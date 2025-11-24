import { IsString, IsOptional, IsEmail, IsUrl } from 'class-validator';

export class CreateContactDto {
  @IsString()
  fullName: string;

  @IsOptional()
  @IsEmail()
  primaryEmail?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  company?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsUrl()
  linkedinUrl?: string;

  @IsOptional()
  metadata?: Record<string, any>;
}

