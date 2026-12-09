import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { LoginDto } from './dto/auth-login.dto.js';
import {User} from '../user/user.entity.js';
import bcrypt from 'bcryptjs';
import { UserDto } from '../user/dto/responses/user.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
    ){}
    async login(loginDto: LoginDto): Promise<UserDto>{
        const userEntity: User = await this.userService.findEntityByEmail(loginDto.email);
        const passwordMatched: boolean = await bcrypt.compare(loginDto.password,userEntity.password);
        if (!passwordMatched){
            throw new UnauthorizedException(`The given password doesn't match`);
        }
        return this.userService.loginUser(userEntity);
    } 
}
