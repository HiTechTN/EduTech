import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class AssignmentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.assignment.create({ data });
  }

  findAll() {
    return this.prisma.assignment.findMany({
      include: { course: true, createdBy: true, submissions: true },
      orderBy: { dueDate: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.assignment.findUnique({
      where: { id },
      include: { course: true, createdBy: true, submissions: true },
    });
  }

  update(id: string, data: any) {
    return this.prisma.assignment.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.assignment.delete({ where: { id } });
  }
}
