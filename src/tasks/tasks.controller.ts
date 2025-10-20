import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe, HttpCode } from '@nestjs/common';

import { CreateTaskDto, UpdateTaskDto } from './dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { TasksService } from './tasks.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { User } from 'src/auth/entities/user.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @Auth()
  create(
    @Body() createTaskDto: CreateTaskDto,
    @GetUser() user: User
  ) {
    return this.tasksService.create( createTaskDto, user );
  }

  @Get()
  @Auth()
  findAll(
    @Query() paginationDto: PaginationDto,
    @GetUser() user: User,
  ) {
    return this.tasksService.findAll( paginationDto, user );
  }

  @Get(':id')
  @Auth()
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.tasksService.findOne( id, user );
  }

  @Patch(':id')
  @Auth()
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateTaskDto: UpdateTaskDto,
    @GetUser() user: User,
  ) {
    return this.tasksService.update( id, updateTaskDto, user );
  }

  @Delete(':id')
  @Auth()
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.tasksService.remove( id, user );
  }
}
