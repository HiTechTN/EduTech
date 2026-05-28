import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { EvaluationsService } from './evaluations.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CurrentUser } from '@/common/decorators';
import { User, EvaluationType } from '@prisma/client';

@ApiTags('evaluations')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @Post()
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create evaluation' })
  async create(@Body() data: { title: string; type: EvaluationType; subjectId: string; classroomId: string; date: Date; maxScore?: number; coefficient?: number }, @CurrentUser() user: User) {
    return this.evaluationsService.create({ ...data, teacherId: user.id });
  }

  @Get()
  @ApiOperation({ summary: 'List evaluations' })
  async findAll(@Body('classroomId') classroomId?: string, @Body('subjectId') subjectId?: string) {
    return this.evaluationsService.findAll(classroomId, subjectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get evaluation details' })
  async findById(@Param('id') id: string) {
    return this.evaluationsService.findById(id);
  }

  @Post(':id/grades')
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Add grade to evaluation' })
  async addGrade(@Param('id') id: string, @Body() data: { studentId: string; score?: number; comment?: string; isAbsent?: boolean }, @CurrentUser() user: User) {
    return this.evaluationsService.addGrade({ ...data, evaluationId: id, gradedBy: user.id });
  }

  @Post(':id/publish')
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Publish evaluation grades' })
  async publish(@Param('id') id: string) {
    return this.evaluationsService.publish(id);
  }
}
