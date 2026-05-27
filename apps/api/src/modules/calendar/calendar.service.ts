import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService) {}

  createEvent(data: any) {
    return this.prisma.event.create({ data });
  }

  findAllEvents() {
    return this.prisma.event.findMany({
      include: { createdBy: true },
      orderBy: { startDate: 'asc' },
    });
  }

  findOneEvent(id: string) {
    return this.prisma.event.findUnique({ where: { id } });
  }

  updateEvent(id: string, data: any) {
    return this.prisma.event.update({ where: { id }, data });
  }

  removeEvent(id: string) {
    return this.prisma.event.delete({ where: { id } });
  }
}
