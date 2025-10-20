import { ConflictException, Injectable, InternalServerErrorException, Logger, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as bcrypt from "bcrypt";

import { CreateUserDto, LoginUserDto } from './dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { User } from './entities/user.entity';

@Injectable()
export class AuthService {

  private readonly logger = new Logger('AuthService');

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async singUp( createUserDto: CreateUserDto ) {
    try {
      const { password } = createUserDto;

      const user = this.userRepository.create({
        ...createUserDto,
        password: bcrypt.hashSync( password, 10 ),
      });

      await this.userRepository.save( user );

      return {
        ...user,
        token: this.getJwtToken({ id: user.id }),
      };
    } catch (error) {
      this.handleDBExceptions( error );
    }
  }

  async singIn( loginUserDto: LoginUserDto ) {
    const { email, password } = loginUserDto;
    const user = await this.userRepository.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
      },
    });

    if ( !user )
      throw new UnauthorizedException(`Credentials are not valid (email)`);

    if ( !bcrypt.compareSync( password, user.password ) )
      throw new UnauthorizedException(`Credentials are not valid (password)`);

    return {
      ...user,
      token: this.getJwtToken({ id: user.id }),
    };
  }

  private getJwtToken( payload: JwtPayload ) {
    return this.jwtService.sign( payload );
  }

  private handleDBExceptions( error: any ) {

    if ( error.sqlState === '23000')
      throw new ConflictException( error.sqlMessage );

    this.logger.error( error );
    throw new InternalServerErrorException(`Unexpected error, check server logs`);
  }
}
