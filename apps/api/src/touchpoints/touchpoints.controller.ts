import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TouchpointsService } from './touchpoints.service';
import { CreateTouchpointDto } from './dto/create-touchpoint.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('touchpoints')
@UseGuards(JwtAuthGuard)
export class TouchpointsController {
  constructor(private readonly touchpointsService: TouchpointsService) {}

  @Post()
  create(@Request() req, @Body() createTouchpointDto: CreateTouchpointDto) {
    return this.touchpointsService.create(req.user.id, createTouchpointDto);
  }

  @Get()
  findAll(@Request() req, @Query('contactId') contactId?: string) {
    return this.touchpointsService.findAll(req.user.id, contactId);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.touchpointsService.findOne(req.user.id, id);
  }
}

