import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
  WsException,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { ChatService } from './chat.service';

@WebSocketGateway({
  namespace: '/ws',
  cors: {
    origin: '*',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(ChatGateway.name);
  private connectedClients = new Map<string, Set<string>>();

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth.token ?? client.handshake.query.token;
      if (!token) {
        client.disconnect();
        return;
      }

      const payload = this.jwtService.verify(token as string);
      const userId = payload.sub;

      client.data.userId = userId;

      if (!this.connectedClients.has(userId)) {
        this.connectedClients.set(userId, new Set());
      }
      this.connectedClients.get(userId)!.add(client.id);

      client.join(`user:${userId}`);
      this.logger.log(`Client connected: ${userId} (socket: ${client.id})`);

      this.server.emit('user:online', { userId, online: true });
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId;
    if (userId) {
      const sockets = this.connectedClients.get(userId);
      if (sockets) {
        sockets.delete(client.id);
        if (sockets.size === 0) {
          this.connectedClients.delete(userId);
          this.server.emit('user:online', { userId, online: false });
        }
      }
    }
    this.logger.log(`Client disconnected: ${userId}`);
  }

  @SubscribeMessage('chat:join')
  async handleJoinRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { roomId: string }) {
    client.join(`room:${data.roomId}`);
    return { event: 'chat:joined', data: { roomId: data.roomId } };
  }

  @SubscribeMessage('chat:leave')
  async handleLeaveRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { roomId: string }) {
    client.leave(`room:${data.roomId}`);
    return { event: 'chat:left', data: { roomId: data.roomId } };
  }

  @SubscribeMessage('chat:send')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string; content: string; contentType?: string },
  ) {
    const userId = client.data.userId;
    if (!userId || !data.roomId || !data.content) {
      throw new WsException('Invalid data');
    }

    const message = await this.chatService.sendMessage(
      data.roomId,
      userId,
      data.content,
      data.contentType,
    );

    this.server.to(`room:${data.roomId}`).emit('chat:message', message);

    return { event: 'chat:sent', data: message };
  }

  @SubscribeMessage('chat:typing')
  async handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string; isTyping: boolean },
  ) {
    client.to(`room:${data.roomId}`).emit('chat:typing', {
      userId: client.data.userId,
      roomId: data.roomId,
      isTyping: data.isTyping,
    });
  }

  @SubscribeMessage('chat:read')
  async handleRead(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string },
  ) {
    await this.chatService.markAsRead(data.roomId, client.data.userId);
  }

  @SubscribeMessage('presence:online')
  async handleGetOnline(@ConnectedSocket() client: Socket) {
    const onlineUsers = Array.from(this.connectedClients.keys());
    client.emit('presence:online', { users: onlineUsers });
  }
}
