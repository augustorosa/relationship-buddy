import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateTouchpointDto } from './dto/create-touchpoint.dto';

@Injectable()
export class TouchpointsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createTouchpointDto: CreateTouchpointDto) {
    // Verify contact belongs to user
    const contact = await this.prisma.contact.findFirst({
      where: {
        id: createTouchpointDto.contactId,
        userId,
      },
    });

    if (!contact) {
      throw new NotFoundException('Contact not found');
    }

    const touchpoint = await this.prisma.touchpoint.create({
      data: {
        ...createTouchpointDto,
        userId,
        occurredAt: new Date(createTouchpointDto.occurredAt),
      },
      include: {
        contact: true,
      },
    });

    // Update contact's lastContactedAt
    await this.prisma.contact.update({
      where: { id: createTouchpointDto.contactId },
      data: {
        lastContactedAt: new Date(createTouchpointDto.occurredAt),
      },
    });

    return touchpoint;
  }

  async findAll(userId: string, contactId?: string) {
    return this.prisma.touchpoint.findMany({
      where: {
        userId,
        ...(contactId && { contactId }),
      },
      include: {
        contact: {
          select: {
            id: true,
            fullName: true,
            primaryEmail: true,
          },
        },
      },
      orderBy: {
        occurredAt: 'desc',
      },
    });
  }

  async findOne(userId: string, id: string) {
    const touchpoint = await this.prisma.touchpoint.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        contact: true,
      },
    });

    if (!touchpoint) {
      throw new NotFoundException('Touchpoint not found');
    }

    return touchpoint;
  }
}

