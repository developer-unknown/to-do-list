import { Injectable } from '@nestjs/common';

import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  constructor(
  ) {}

  findUser( user: User ) {
    return user;
  }
}
