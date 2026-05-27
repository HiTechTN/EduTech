import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { AdminService } from './admin.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('SUPER_ADMIN', 'SCHOOL_ADMIN')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Admin dashboard stats' })
  async getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('health')
  @ApiOperation({ summary: 'System health check' })
  async getHealth() {
    return this.adminService.getSystemHealth();
  }
}
