import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class CadenceService {
  constructor(private prisma: PrismaService) {}

  async generateWeeklyTasks(userId: string, tagIds?: string[]) {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Build where clause
    const where: any = {
      userId,
      OR: [
        { lastContactedAt: null },
        { lastContactedAt: { lt: oneWeekAgo } },
      ],
    };

    // Filter by tags if provided
    if (tagIds && tagIds.length > 0) {
      where.contactTags = {
        some: {
          tagId: {
            in: tagIds,
          },
        },
      };
    }

    // Get all eligible contacts
    const eligibleContacts = await this.prisma.contact.findMany({
      where,
      include: {
        contactTags: {
          include: {
            tag: true,
          },
        },
      },
    });

    if (eligibleContacts.length === 0) {
      return {
        message: 'No eligible contacts found for cadence',
        tasks: [],
      };
    }

    // Randomly select 2 contacts for call and 2 for email
    const shuffled = [...eligibleContacts].sort(() => 0.5 - Math.random());
    const selectedForCall = shuffled.slice(0, Math.min(2, shuffled.length));
    const remaining = shuffled.slice(selectedForCall.length);
    const selectedForEmail = remaining.slice(0, Math.min(2, remaining.length));

    const tasks = [];

    // Create call tasks
    for (const contact of selectedForCall) {
      const task = await this.prisma.cadenceTask.create({
        data: {
          userId,
          contactId: contact.id,
          actionType: 'call',
          status: 'pending',
          scheduledFor: now,
          selectionReason: `Weekly random selection${tagIds ? ` (tags: ${tagIds.join(', ')})` : ''}`,
        },
        include: {
          contact: true,
        },
      });
      tasks.push(task);
    }

    // Create email tasks
    for (const contact of selectedForEmail) {
      const task = await this.prisma.cadenceTask.create({
        data: {
          userId,
          contactId: contact.id,
          actionType: 'email',
          status: 'pending',
          scheduledFor: now,
          selectionReason: `Weekly random selection${tagIds ? ` (tags: ${tagIds.join(', ')})` : ''}`,
        },
        include: {
          contact: true,
        },
      });
      tasks.push(task);
    }

    return {
      message: `Generated ${tasks.length} cadence tasks`,
      tasks,
    };
  }

  async getWeeklyTasks(userId: string) {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay()); // Start of current week

    return this.prisma.cadenceTask.findMany({
      where: {
        userId,
        scheduledFor: {
          gte: startOfWeek,
        },
      },
      include: {
        contact: {
          include: {
            contactTags: {
              include: {
                tag: true,
              },
            },
          },
        },
      },
      orderBy: {
        scheduledFor: 'desc',
      },
    });
  }

  async completeTask(userId: string, taskId: string) {
    const task = await this.prisma.cadenceTask.findFirst({
      where: {
        id: taskId,
        userId,
      },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return this.prisma.cadenceTask.update({
      where: { id: taskId },
      data: {
        status: 'completed',
        completedAt: new Date(),
      },
      include: {
        contact: true,
      },
    });
  }

  async snoozeTask(userId: string, taskId: string, days: number = 7) {
    const task = await this.prisma.cadenceTask.findFirst({
      where: {
        id: taskId,
        userId,
      },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    const newScheduledDate = new Date();
    newScheduledDate.setDate(newScheduledDate.getDate() + days);

    return this.prisma.cadenceTask.update({
      where: { id: taskId },
      data: {
        status: 'snoozed',
        scheduledFor: newScheduledDate,
      },
      include: {
        contact: true,
      },
    });
  }
}

