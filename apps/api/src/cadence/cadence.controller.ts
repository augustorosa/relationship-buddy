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
import { CadenceService } from './cadence.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('cadence')
@UseGuards(JwtAuthGuard)
export class CadenceController {
  constructor(private readonly cadenceService: CadenceService) {}

  @Post('generate')
  generateWeeklyTasks(
    @Request() req,
    @Body() body: { tagIds?: string[] }
  ) {
    return this.cadenceService.generateWeeklyTasks(req.user.id, body.tagIds);
  }

  @Get('tasks')
  getWeeklyTasks(@Request() req) {
    return this.cadenceService.getWeeklyTasks(req.user.id);
  }

  @Post('tasks/:id/complete')
  completeTask(@Request() req, @Param('id') id: string) {
    return this.cadenceService.completeTask(req.user.id, id);
  }

  @Post('tasks/:id/snooze')
  snoozeTask(
    @Request() req,
    @Param('id') id: string,
    @Body() body: { days?: number }
  ) {
    return this.cadenceService.snoozeTask(req.user.id, id, body.days);
  }
}

