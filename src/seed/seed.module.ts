import { Module } from '@nestjs/common';

import { TasksModule } from 'src/tasks/tasks.module';
import { AuthModule } from 'src/auth/auth.module';
import { SeedController } from './seed.controller';
import { SeedService } from './seed.service';

@Module({
  imports: [
    AuthModule,
    TasksModule,
  ],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
