import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateTaskDto, UpdateTaskDto } from './dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Task } from './entities/task.entity';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class TasksService {

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async create( createTaskDto: CreateTaskDto, user: User ) {
    try {

      const task = this.taskRepository.create({
        ...createTaskDto,
        user,
      });

      await this.taskRepository.save( task );
      
      return task;
    } catch (error) {
      console.log( error );
    }
  }

  async findAll( paginationDto: PaginationDto, user: User ) {
    const { limit = 10, skip = 0 } = paginationDto;
    return await this.taskRepository.find({
      take: limit,
      skip,
      where: { user },
    });
  }

  async findOne(id: number, user: User ) {
    const task = await this.taskRepository.findOneBy({ id, user });

    if ( !task )
      throw new NotFoundException(`The task with id ${ id } was not found`);

    return task;
  }

  async update( id: number, updateTaskDto: UpdateTaskDto, user: User ) {
    const task = await this.findOne( id, user );

    const newTask = {
      ...task,
      ...updateTaskDto,
    };

    await this.taskRepository.save( newTask );

    return newTask;
  }

  async remove( id: number, user: User ) {
    const task = await this.findOne( id, user );
    await this.taskRepository.remove( task );
  }

  async deleteAllTasks() {

    const queryBuilder = this.taskRepository.createQueryBuilder('task');
    try {
      await queryBuilder
      .delete()
      .where({})
      .execute();
    } catch (error) {
      console.log( error );
    }
  }
}
