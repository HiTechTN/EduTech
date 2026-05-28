import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Injectable } from '@nestjs/common';

@WebSocketGateway({
  namespace: '/ws',
  cors: { origin: '*', credentials: true },
})
@Injectable()
export class NotificationsGateway {
  @WebSocketServer()
  server!: Server;

  sendNotification(userId: string, notification: Record<string, unknown>) {
    this.server.to(`user:${userId}`).emit('notification', notification);
  }

  sendBulkNotification(userIds: string[], notification: Record<string, unknown>) {
    userIds.forEach((userId) => {
      this.server.to(`user:${userId}`).emit('notification', notification);
    });
  }
}
