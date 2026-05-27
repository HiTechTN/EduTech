import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(private readonly prisma: PrismaService) {}

  async createRoom(name: string, type: 'DIRECT' | 'GROUP' | 'CHANNEL', participantIds: string[]) {
    const room = await this.prisma.chatRoom.create({
      data: {
        name,
        type,
        participants: {
          create: participantIds.map((userId) => ({
            userId,
          })),
        },
      },
      include: {
        participants: {
          include: { user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
        },
      },
    });

    return room;
  }

  async getUserRooms(userId: string) {
    return this.prisma.chatRoom.findMany({
      where: {
        participants: { some: { userId } },
        isArchived: false,
      },
      include: {
        participants: {
          include: { user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          select: { id: true, content: true, createdAt: true, senderId: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async getMessages(roomId: string, userId: string, page = 1, limit = 50) {
    const participant = await this.prisma.chatParticipant.findFirst({
      where: { roomId, userId },
    });

    if (!participant) {
      throw new Error('Not a participant of this room');
    }

    const skip = (page - 1) * limit;

    const [messages, total] = await Promise.all([
      this.prisma.chatMessage.findMany({
        where: { roomId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        },
      }),
      this.prisma.chatMessage.count({ where: { roomId } }),
    ]);

    return {
      items: messages.reverse(),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async sendMessage(roomId: string, senderId: string, content: string, contentType = 'TEXT') {
    const message = await this.prisma.chatMessage.create({
      data: {
        roomId,
        senderId,
        content,
        contentType,
      },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
      },
    });

    await this.prisma.chatRoom.update({
      where: { id: roomId },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  async markAsRead(roomId: string, userId: string) {
    await this.prisma.chatParticipant.updateMany({
      where: { roomId, userId },
      data: { lastReadAt: new Date() },
    });
  }
}
