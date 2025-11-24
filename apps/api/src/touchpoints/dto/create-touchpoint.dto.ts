import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';

export enum TouchpointChannel {
  CALL = 'call',
  EMAIL = 'email',
  COFFEE = 'coffee',
  MEETING = 'meeting',
  OTHER = 'other',
}

export class CreateTouchpointDto {
  @IsString()
  contactId: string;

  @IsEnum(TouchpointChannel)
  channel: TouchpointChannel;

  @IsOptional()
  @IsString()
  subject?: string;

  @IsOptional()
  @IsString()
  summary?: string;

  @IsDateString()
  occurredAt: string;

  @IsOptional()
  metadata?: Record<string, any>;
}

