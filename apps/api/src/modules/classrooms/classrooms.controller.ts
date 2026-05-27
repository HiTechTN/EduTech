import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { ClassroomsService } from './classrooms.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';

@ApiTags('classrooms')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('classrooms')
export class ClassroomsController {
  constructor(private readonly classroomsService: ClassroomsService) {}

  @Post()
  @Roles('SCHOOL_ADMIN', 'SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create a classroom' })
  async create(@Body() data: { schoolId: string; academicYearId: string; name: string; level: string; section?: string; mainTeacherId?: string; maxStudents?: number }) {
    return this.classroomsService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'List classrooms' })
  async findAll(@Body('schoolId') schoolId?: string) {
    return this.classroomsService.findAll(schoolId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get classroom details' })
  async findById(@Param('id') id: string) {
    return this.classroomsService.findById(id);
  }

  @Patch(':id')
  @Roles('SCHOOL_ADMIN', 'SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update classroom' })
  async update(@Param('id') id: string, @Body() data: Record<string, unknown>) {
    return this.classroomsService.update(id, data);
  }

  @Delete(':id')
  @Roles('SCHOOL_ADMIN', 'SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Delete classroom' })
  async remove(@Param('id') id: string) {
    return this.classroomsService.remove(id);
  }
}
