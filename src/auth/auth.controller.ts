import { Controller, Post, Body } from '@nestjs/common';

import { CreateUserDto, LoginUserDto } from './dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  singUp(@Body() createUserDto: CreateUserDto) {
    return this.authService.singUp( createUserDto );
  }

  @Post('login')
  singIn(@Body() loginUserDto: LoginUserDto) {
    return this.authService.singIn( loginUserDto );
  }
}
