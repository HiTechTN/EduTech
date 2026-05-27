import { Controller, Post, Get, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { AiService } from './ai.service';
import { Roles } from '@/common/decorators';
import { RolesGuard } from '@/common/guards/roles.guard';
import { CurrentUser } from '@/common/decorators';
import { User } from '@prisma/client';

@ApiTags('ai')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  @ApiOperation({ summary: 'Chat with AI assistant' })
  async chat(
    @Body() data: { message: string; conversationId?: string; courseId?: string },
    @CurrentUser() user: User,
  ) {
    return this.aiService.chat(data.conversationId, user.id, data.message, data.courseId);
  }

  @Post('generate-quiz')
  @Roles('TEACHER', 'SCHOOL_ADMIN')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Generate quiz with AI' })
  async generateQuiz(@Body() data: { courseId: string; topic: string; difficulty?: string; count?: number }) {
    return this.aiService.generateQuiz(data.courseId, data.topic, data.difficulty, data.count);
  }

  @Post('summarize')
  @ApiOperation({ summary: 'Summarize text' })
  async summarize(@Body() data: { text: string }) {
    return this.aiService.summarize(data.text);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Get AI conversations' })
  async getConversations(@CurrentUser() user: User) {
    return this.aiService.getConversations(user.id);
  }
}
