import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from 'src/auth/auth.module';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([ Task ]),
  ],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [ TasksService ],
})
export class TasksModule {}
