import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService : UsersService, 
        private readonly jwtService : JwtService,
    ){}

    async register(dto: RegisterDto) {
        const existing = await this.usersService.findByEmail(dto.email)
        if(existing) {
            throw new ConflictException('Email deja utilise')
        }
        const hashed = await bcrypt.hash(dto.password, 10)
        const user = await this.usersService.create({ email: dto.email, password: hashed})
        return {accessToken : this.jwtService.sign({sub: user.id, email:user.email})}
    }

    async login(dto: LoginDto) {
        const user = await this.usersService.findByEmail(dto.email)
        if(!user) {
            throw new UnauthorizedException('Identifiants incorrects')
        }
        const ok = await bcrypt.compare(dto.password, user.password)
        if(!ok) {
            throw new UnauthorizedException('Identifiants incorrects')
        }
        return {accessToken : this.jwtService.sign({sub: user.id, email:user.email})}
    }
}
