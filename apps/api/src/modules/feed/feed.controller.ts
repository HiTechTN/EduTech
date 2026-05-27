import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { FeedService } from './feed.service';
import { CurrentUser } from '@/common/decorators';
import { User } from '@prisma/client';

@ApiTags('feed')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('feed')
export class FeedController {
  constructor(private readonly feedService: FeedService) {}

  @Get()
  @ApiOperation({ summary: 'Get social feed' })
  async getFeed(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('classroomId') classroomId?: string,
  ) {
    return this.feedService.getFeed({
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 20,
      classroomId,
    });
  }

  @Post('posts')
  @ApiOperation({ summary: 'Create a post' })
  async createPost(
    @Body() data: { content: string; classroomId?: string; imageUrl?: string; tags?: string[] },
    @CurrentUser() user: User,
  ) {
    return this.feedService.createPost({ ...data, authorId: user.id });
  }

  @Post('posts/:postId/comments')
  @ApiOperation({ summary: 'Add comment to post' })
  async addComment(
    @Param('postId') postId: string,
    @Body() data: { content: string; parentId?: string },
    @CurrentUser() user: User,
  ) {
    return this.feedService.addComment({ postId, authorId: user.id, ...data });
  }

  @Post('reactions')
  @ApiOperation({ summary: 'Toggle reaction' })
  async toggleReaction(
    @Body() data: { postId?: string; commentId?: string; type: string },
    @CurrentUser() user: User,
  ) {
    return this.feedService.addReaction({ ...data, userId: user.id });
  }
}
