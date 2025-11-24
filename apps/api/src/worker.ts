import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CadenceService } from './cadence/cadence.service';
import { PrismaService } from './common/prisma/prisma.service';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const connection = new IORedis({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
  });

  // Create queues
  const cadenceQueue = new Queue('cadence', { connection });

  // Weekly cadence job - runs every Monday at 8 AM
  cadenceQueue.add(
    'weekly-selection',
    {},
    {
      repeat: {
        pattern: '0 8 * * 1', // Cron: Every Monday at 8 AM
      },
    }
  );

  // Process cadence jobs
  const worker = cadenceQueue.worker('weekly-selection', async (job) => {
    const cadenceService = app.get(CadenceService);
    const prismaService = app.get(PrismaService);

    // Get all users
    const users = await prismaService.user.findMany();

    for (const user of users) {
      try {
        await cadenceService.generateWeeklyTasks(user.id);
        console.log(`Generated weekly tasks for user ${user.email}`);
      } catch (error) {
        console.error(`Error generating tasks for user ${user.email}:`, error);
      }
    }
  });

  worker.on('completed', (job) => {
    console.log(`Job ${job.id} completed`);
  });

  worker.on('failed', (job, err) => {
    console.error(`Job ${job?.id} failed:`, err);
  });

  console.log('🔄 Worker started - processing background jobs');
}

bootstrap();

