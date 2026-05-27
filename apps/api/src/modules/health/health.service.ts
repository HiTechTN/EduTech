import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check() {
    const health = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: false,
        redis: false,
        minio: false,
        ollama: false,
      },
    };

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      health.services.database = true;
    } catch {
      health.status = 'degraded';
    }

    try {
      const resp = await fetch(`http://${process.env.REDIS_HOST ?? 'redis'}:${process.env.REDIS_PORT ?? 6379}/ping`);
      if (resp.ok) health.services.redis = true;
    } catch {
      health.status = 'degraded';
    }

    try {
      const resp = await fetch(process.env.OLLAMA_BASE_URL ? `${process.env.OLLAMA_BASE_URL}/api/tags` : 'http://ollama:11434/api/tags', {
        signal: AbortSignal.timeout(5000),
      });
      if (resp.ok) health.services.ollama = true;
    } catch {
      health.status = 'degraded';
    }

    return health;
  }
}
