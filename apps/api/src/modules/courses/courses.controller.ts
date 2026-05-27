import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { CoursesService } from './courses.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CurrentUser } from '@/common/decorators';
import { User } from '@prisma/client';

@ApiTags('courses')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create a course' })
  async create(@Body() data: { title: string; description?: string; subjectId?: string; classroomId?: string; chapterNumber?: number; tags?: string[] }, @CurrentUser() user: User) {
    return this.coursesService.create({ ...data, teacherId: user.id });
  }

  @Get()
  @ApiOperation({ summary: 'List courses' })
  async findAll(
    @Query('classroomId') classroomId?: string,
    @Query('subjectId') subjectId?: string,
    @Query('teacherId') teacherId?: string,
    @CurrentUser() user?: User,
  ) {
    const params: Record<string, unknown> = {};
    if (classroomId) params.classroomId = classroomId;
    if (subjectId) params.subjectId = subjectId;
    if (teacherId) params.teacherId = teacherId;
    if (user?.role === 'STUDENT') params.published = true;
    return this.coursesService.findAll(params as { classroomId?: string; subjectId?: string; teacherId?: string; published?: boolean });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get course details' })
  async findById(@Param('id') id: string) {
    return this.coursesService.findById(id);
  }

  @Patch(':id')
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update course' })
  async update(@Param('id') id: string, @Body() data: Record<string, unknown>) {
    return this.coursesService.update(id, data);
  }

  @Post(':id/publish')
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Publish course' })
  async publish(@Param('id') id: string, @Body('publish') publish?: boolean) {
    return this.coursesService.publish(id, publish ?? true);
  }

  @Delete(':id')
  @Roles('TEACHER', 'SCHOOL_ADMIN', 'SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Delete course' })
  async remove(@Param('id') id: string) {
    return this.coursesService.remove(id);
  }
}
