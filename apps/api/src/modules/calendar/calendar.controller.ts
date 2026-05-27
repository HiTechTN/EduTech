import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards } from '@nestjs/common';
import { CalendarService } from './calendar.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('calendar')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @UseGuards(JwtAuthGuard)
  @Post('events')
  createEvent(@Body() data: any) {
    return this.calendarService.createEvent(data);
  }

  @UseGuards(JwtAuthGuard)
  @Get('events')
  findAllEvents() {
    return this.calendarService.findAllEvents();
  }

  @UseGuards(JwtAuthGuard)
  @Get('events/:id')
  findOneEvent(@Param('id') id: string) {
    return this.calendarService.findOneEvent(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('events/:id')
  updateEvent(@Param('id') id: string, @Body() data: any) {
    return this.calendarService.updateEvent(id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('events/:id')
  removeEvent(@Param('id') id: string) {
    return this.calendarService.removeEvent(id);
  }
}
