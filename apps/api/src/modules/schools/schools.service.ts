import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class SchoolsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string; slug: string; tenantId: string; address?: string; phone?: string; email?: string }) {
    return this.prisma.school.create({ data });
  }

  async findAll(tenantId?: string) {
    const where = tenantId ? { tenantId } : {};
    return this.prisma.school.findMany({
      where,
      include: {
        _count: { select: { users: true, classrooms: true } },
      },
    });
  }

  async findById(id: string) {
    const school = await this.prisma.school.findUnique({
      where: { id },
      include: {
        classrooms: {
          include: { _count: { select: { enrollments: true } } },
        },
        users: {
          select: { id: true, firstName: true, lastName: true, email: true, role: true, status: true },
        },
        subjects: true,
        academicYears: { where: { isCurrent: true } },
        _count: { select: { users: true, classrooms: true, subjects: true } },
      },
    });

    if (!school) throw new NotFoundException('School not found');
    return school;
  }

  async update(id: string, data: Record<string, unknown>) {
    const school = await this.prisma.school.findUnique({ where: { id } });
    if (!school) throw new NotFoundException('School not found');

    return this.prisma.school.update({ where: { id }, data });
  }

  async remove(id: string) {
    const school = await this.prisma.school.findUnique({ where: { id } });
    if (!school) throw new NotFoundException('School not found');

    return this.prisma.school.update({ where: { id }, data: { isActive: false } });
  }
}
