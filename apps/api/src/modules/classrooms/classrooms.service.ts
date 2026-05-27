import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class ClassroomsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { schoolId: string; academicYearId: string; name: string; level: string; section?: string; mainTeacherId?: string; maxStudents?: number }) {
    return this.prisma.classroom.create({ data });
  }

  async findAll(schoolId?: string) {
    const where = schoolId ? { schoolId } : {};
    return this.prisma.classroom.findMany({
      where,
      include: {
        _count: { select: { enrollments: true, courses: true } },
        mainTeacher: { select: { id: true, firstName: true, lastName: true } },
        academicYear: { select: { id: true, name: true, isCurrent: true } },
      },
      orderBy: [{ level: 'asc' }, { name: 'asc' }],
    });
  }

  async findById(id: string) {
    const classroom = await this.prisma.classroom.findUnique({
      where: { id },
      include: {
        mainTeacher: { select: { id: true, firstName: true, lastName: true, email: true } },
        academicYear: true,
        enrollments: {
          include: { student: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } } },
        },
        courses: {
          include: { subject: true, teacher: { select: { id: true, firstName: true, lastName: true } } },
        },
        timetableSlots: { orderBy: [{ day: 'asc' }, { startTime: 'asc' }] },
        _count: { select: { enrollments: true, courses: true, evaluations: true, absences: true } },
      },
    });

    if (!classroom) throw new NotFoundException('Classroom not found');
    return classroom;
  }

  async update(id: string, data: Record<string, unknown>) {
    const classroom = await this.prisma.classroom.findUnique({ where: { id } });
    if (!classroom) throw new NotFoundException('Classroom not found');

    return this.prisma.classroom.update({ where: { id }, data });
  }

  async remove(id: string) {
    const classroom = await this.prisma.classroom.findUnique({ where: { id } });
    if (!classroom) throw new NotFoundException('Classroom not found');

    return this.prisma.classroom.delete({ where: { id } });
  }
}
