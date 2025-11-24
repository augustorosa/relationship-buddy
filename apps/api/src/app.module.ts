import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ContactsModule } from './contacts/contacts.module';
import { TagsModule } from './tags/tags.module';
import { TouchpointsModule } from './touchpoints/touchpoints.module';
import { CadenceModule } from './cadence/cadence.module';
import { SyncModule } from './sync/sync.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    ContactsModule,
    TagsModule,
    TouchpointsModule,
    CadenceModule,
    SyncModule,
  ],
})
export class AppModule {}

