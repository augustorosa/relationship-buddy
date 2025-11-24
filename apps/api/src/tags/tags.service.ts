import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createTagDto: CreateTagDto) {
    return this.prisma.tag.create({
      data: {
        ...createTagDto,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.tag.findMany({
      where: { userId },
      include: {
        _count: {
          select: {
            contactTags: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(userId: string, id: string) {
    const tag = await this.prisma.tag.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        contactTags: {
          include: {
            contact: true,
          },
        },
      },
    });

    if (!tag) {
      throw new NotFoundException('Tag not found');
    }

    return tag;
  }

  async remove(userId: string, id: string) {
    const tag = await this.prisma.tag.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!tag) {
      throw new NotFoundException('Tag not found');
    }

    await this.prisma.tag.delete({
      where: { id },
    });

    return { message: 'Tag deleted successfully' };
  }

  async addTagToContact(userId: string, contactId: string, tagId: string) {
    // Verify contact belongs to user
    const contact = await this.prisma.contact.findFirst({
      where: {
        id: contactId,
        userId,
      },
    });

    if (!contact) {
      throw new NotFoundException('Contact not found');
    }

    // Verify tag belongs to user
    const tag = await this.prisma.tag.findFirst({
      where: {
        id: tagId,
        userId,
      },
    });

    if (!tag) {
      throw new NotFoundException('Tag not found');
    }

    return this.prisma.contactTag.create({
      data: {
        contactId,
        tagId,
      },
      include: {
        tag: true,
      },
    });
  }

  async removeTagFromContact(userId: string, contactId: string, tagId: string) {
    await this.prisma.contactTag.deleteMany({
      where: {
        contactId,
        tagId,
        contact: {
          userId,
        },
      },
    });

    return { message: 'Tag removed from contact' };
  }
}

