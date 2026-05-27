import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class FeedService {
  constructor(private readonly prisma: PrismaService) {}

  async getFeed(params: { page?: number; limit?: number; classroomId?: string }) {
    const { page = 1, limit = 20, classroomId } = params;
    const skip = (page - 1) * limit;

    const where = classroomId ? { classroomId } : {};

    const [posts, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
        include: {
          author: { select: { id: true, firstName: true, lastName: true, avatarUrl: true, role: true } },
          comments: {
            take: 3,
            orderBy: { createdAt: 'desc' },
            include: { author: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
          },
          reactions: {
            select: { type: true, userId: true },
          },
          _count: { select: { comments: true, reactions: true } },
        },
      }),
      this.prisma.post.count({ where }),
    ]);

    return {
      items: posts,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async createPost(data: { authorId: string; content: string; classroomId?: string; imageUrl?: string; tags?: string[] }) {
    return this.prisma.post.create({
      data,
      include: {
        author: { select: { id: true, firstName: true, lastName: true, avatarUrl: true, role: true } },
      },
    });
  }

  async addComment(data: { postId: string; authorId: string; content: string; parentId?: string }) {
    return this.prisma.comment.create({
      data,
      include: { author: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
    });
  }

  async addReaction(data: { postId?: string; commentId?: string; userId: string; type: string }) {
    const existing = await this.prisma.reaction.findFirst({
      where: { postId: data.postId ?? undefined, commentId: data.commentId ?? undefined, userId: data.userId, type: data.type as never },
    });

    if (existing) {
      await this.prisma.reaction.delete({ where: { id: existing.id } });
      return { removed: true };
    }

    return this.prisma.reaction.create({
      data: { postId: data.postId, commentId: data.commentId, userId: data.userId, type: data.type as never },
    });
  }
}
