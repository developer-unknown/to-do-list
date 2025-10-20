import { Controller, Get } from '@nestjs/common';

import { UsersService } from './users.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { User } from './entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Auth()
  findUser(
    @GetUser() user: User,
  ) {
    return this.usersService.findUser( user );
  }
}
