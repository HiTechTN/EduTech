import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { EvaluationType } from '@prisma/client';

@Injectable()
export class EvaluationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    title: string;
    type: EvaluationType;
    subjectId: string;
    classroomId: string;
    teacherId: string;
    date: Date;
    maxScore?: number;
    coefficient?: number;
  }) {
    return this.prisma.evaluation.create({
      data,
      include: {
        subject: true,
        classroom: true,
        teacher: { select: { id: true, firstName: true, lastName: true } },
      },
    });
  }

  async findAll(classroomId?: string, subjectId?: string) {
    const where: Record<string, unknown> = {};
    if (classroomId) where.classroomId = classroomId;
    if (subjectId) where.subjectId = subjectId;

    return this.prisma.evaluation.findMany({
      where,
      include: {
        subject: { select: { id: true, name: true, color: true } },
        classroom: { select: { id: true, name: true } },
        _count: { select: { grades: true } },
      },
      orderBy: { date: 'desc' },
    });
  }

  async findById(id: string) {
    const evaluation = await this.prisma.evaluation.findUnique({
      where: { id },
      include: {
        subject: true,
        classroom: true,
        teacher: { select: { id: true, firstName: true, lastName: true } },
        grades: {
          include: { student: { select: { id: true, firstName: true, lastName: true } } },
        },
      },
    });
    if (!evaluation) throw new NotFoundException('Evaluation not found');
    return evaluation;
  }

  async addGrade(data: { evaluationId: string; studentId: string; score?: number; comment?: string; isAbsent?: boolean; gradedBy: string }) {
    return this.prisma.grade.create({ data });
  }

  async publish(id: string) {
    return this.prisma.evaluation.update({
      where: { id },
      data: { isPublished: true },
    });
  }
}
