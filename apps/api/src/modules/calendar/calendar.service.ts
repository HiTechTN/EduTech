import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService) {}

  createEvent(data: any) {
    return this.prisma.schoolEvent.create({ data });
  }

  findAllEvents() {
    return this.prisma.schoolEvent.findMany({
      include: { creator: true },
      orderBy: { startDate: 'asc' },
    });
  }

  findOneEvent(id: string) {
    return this.prisma.schoolEvent.findUnique({ where: { id } });
  }

  updateEvent(id: string, data: any) {
    return this.prisma.schoolEvent.update({ where: { id }, data });
  }

  removeEvent(id: string) {
    return this.prisma.schoolEvent.delete({ where: { id } });
  }
}
