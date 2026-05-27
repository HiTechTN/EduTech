import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    title: string;
    description?: string;
    teacherId: string;
    subjectId?: string;
    classroomId?: string;
    chapterNumber?: number;
    tags?: string[];
  }) {
    return this.prisma.course.create({
      data,
      include: {
        teacher: { select: { id: true, firstName: true, lastName: true } },
        subject: true,
        classroom: true,
      },
    });
  }

  async findAll(params: { classroomId?: string; subjectId?: string; teacherId?: string; published?: boolean }) {
    const where: Record<string, unknown> = {};
    if (params.classroomId) where.classroomId = params.classroomId;
    if (params.subjectId) where.subjectId = params.subjectId;
    if (params.teacherId) where.teacherId = params.teacherId;
    if (params.published !== undefined) where.isPublished = params.published;

    return this.prisma.course.findMany({
      where,
      include: {
        teacher: { select: { id: true, firstName: true, lastName: true } },
        subject: { select: { id: true, name: true, code: true, color: true } },
        classroom: { select: { id: true, name: true, level: true } },
        _count: { select: { files: true, quizzes: true } },
      },
      orderBy: [{ chapterNumber: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findById(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        teacher: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        subject: true,
        classroom: { include: { enrollments: { include: { student: { select: { id: true, firstName: true, lastName: true } } } } } },
        files: true,
        quizzes: { include: { _count: { select: { questions: true, attempts: true } } } },
        evaluations: { select: { id: true, title: true, type: true, date: true, isPublished: true } },
      },
    });

    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async update(id: string, data: Record<string, unknown>) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course) throw new NotFoundException('Course not found');

    return this.prisma.course.update({ where: { id }, data });
  }

  async publish(id: string, publish = true) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course) throw new NotFoundException('Course not found');

    return this.prisma.course.update({
      where: { id },
      data: { isPublished: publish, publishedAt: publish ? new Date() : null },
    });
  }

  async remove(id: string) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course) throw new NotFoundException('Course not found');

    return this.prisma.course.delete({ where: { id } });
  }
}
