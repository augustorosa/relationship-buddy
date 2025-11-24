import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tags')
@UseGuards(JwtAuthGuard)
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  create(@Request() req, @Body() createTagDto: CreateTagDto) {
    return this.tagsService.create(req.user.id, createTagDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.tagsService.findAll(req.user.id);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.tagsService.findOne(req.user.id, id);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.tagsService.remove(req.user.id, id);
  }

  @Post(':tagId/contacts/:contactId')
  addTagToContact(
    @Request() req,
    @Param('tagId') tagId: string,
    @Param('contactId') contactId: string
  ) {
    return this.tagsService.addTagToContact(req.user.id, contactId, tagId);
  }

  @Delete(':tagId/contacts/:contactId')
  removeTagFromContact(
    @Request() req,
    @Param('tagId') tagId: string,
    @Param('contactId') contactId: string
  ) {
    return this.tagsService.removeTagFromContact(req.user.id, contactId, tagId);
  }
}

