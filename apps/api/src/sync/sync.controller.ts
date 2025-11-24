import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { SyncService } from './sync.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('sync')
@UseGuards(JwtAuthGuard)
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post('csv')
  async importCSV(@Request() req, @Body() body: { csvContent: string }) {
    return this.syncService.importContactsFromCSV(req.user.id, body.csvContent);
  }
}

