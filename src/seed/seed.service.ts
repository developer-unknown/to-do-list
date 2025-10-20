import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user.entity';
import { TasksService } from 'src/tasks/tasks.service';
import { Repository } from 'typeorm';
import { initialData } from './data/seed-data';
import { Task } from 'src/tasks/entities/task.entity';

@Injectable()
export class SeedService {

  constructor(
    private readonly tasksService: TasksService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async runSeed() {

    await this.deleteTables();    

    const user = await this.insertUsers();

    await this.insertNewTasks( user );
    
    return `SEED EXECUTED`;
  }

  private async deleteTables() {
    await this.tasksService.deleteAllTasks();

    const queryBuilder = this.userRepository.createQueryBuilder('user');
    try {
      await queryBuilder
      .delete()
      .where({})
      .execute();
    } catch (error) {
      console.log( error );
    }
  }

  private async insertUsers() {

    const seedUsers = initialData.users;
    
    const users: User[] = [];

    seedUsers.forEach( user => {
      users.push( this.userRepository.create( user ) )
    });

    const dbUsers = await this.userRepository.save( seedUsers )

    return dbUsers[0];
  }

  private async insertNewTasks( user: User ) {

    await this.tasksService.deleteAllTasks();

    const tasks = initialData.tasks;

    const insertPromises: Promise<Task | undefined>[] = [];

    tasks.forEach( task => {
      insertPromises.push( this.tasksService.create( task, user ) );
    });

    await Promise.all( insertPromises );

    return true;
  }
}
