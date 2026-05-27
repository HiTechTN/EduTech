import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { SchoolsService } from './schools.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';

@ApiTags('schools')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('schools')
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  @Post()
  @Roles('SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create a school' })
  async create(@Body() data: { name: string; slug: string; tenantId: string; address?: string; phone?: string; email?: string }) {
    return this.schoolsService.create(data);
  }

  @Get()
  @Roles('SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'List all schools' })
  async findAll() {
    return this.schoolsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get school details' })
  async findById(@Param('id') id: string) {
    return this.schoolsService.findById(id);
  }

  @Patch(':id')
  @Roles('SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update school' })
  async update(@Param('id') id: string, @Body() data: Record<string, unknown>) {
    return this.schoolsService.update(id, data);
  }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Deactivate school' })
  async remove(@Param('id') id: string) {
    return this.schoolsService.remove(id);
  }
}
