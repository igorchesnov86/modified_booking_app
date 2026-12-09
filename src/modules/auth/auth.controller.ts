import { Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus
 } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { UserSaveDto } from '../user/dto/requests/user.save-dto.js';
import { UserDto } from '../user/dto/responses/user.dto.js';
import { LoginDto } from './dto/auth-login.dto.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly userService: UserService,
        private readonly authService: AuthService,
    ){}
    @Post('signup')
    @HttpCode(HttpStatus.CREATED)
    async createUserRequest(@Body() userSaveDto: UserSaveDto): Promise<UserDto>{
        return this.userService.createUser(userSaveDto);
    }

    @Post('login')
    async loginRequest(@Body() loginDto: LoginDto): Promise<UserDto>{
        return await this.authService.login(loginDto);
    }
}
