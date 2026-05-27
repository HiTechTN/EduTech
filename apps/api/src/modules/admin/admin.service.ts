import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboard() {
    const [
      totalUsers,
      totalSchools,
      totalClassrooms,
      totalCourses,
      activeUsers,
      recentUsers,
      totalNotifications,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.school.count({ where: { isActive: true } }),
      this.prisma.classroom.count(),
      this.prisma.course.count(),
      this.prisma.user.count({ where: { status: 'ACTIVE' } }),
      this.prisma.user.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        select: { id: true, firstName: true, lastName: true, email: true, role: true, createdAt: true },
      }),
      this.prisma.notification.count({ where: { isRead: false } }),
    ]);

    return {
      stats: {
        totalUsers,
        totalSchools,
        totalClassrooms,
        totalCourses,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        unreadNotifications: totalNotifications,
      },
      recentUsers,
    };
  }

  async getSystemHealth() {
    return {
      database: await this.checkDatabase(),
      redis: await this.checkRedis(),
      storage: await this.checkStorage(),
      uptime: process.uptime(),
    };
  }

  private async checkDatabase() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'healthy', latency: 'ok' };
    } catch {
      return { status: 'unhealthy', latency: 'error' };
    }
  }

  private async checkRedis() {
    try {
      const resp = await fetch(`http://${process.env.REDIS_HOST ?? 'redis'}:${process.env.REDIS_PORT ?? 6379}/ping`);
      return { status: resp.ok ? 'healthy' : 'unhealthy' };
    } catch {
      return { status: 'unhealthy' };
    }
  }

  private async checkStorage() {
    try {
      const resp = await fetch(`http://minio:9000/minio/health/live`);
      return { status: resp.ok ? 'healthy' : 'unhealthy' };
    } catch {
      return { status: 'unhealthy' };
    }
  }
}
