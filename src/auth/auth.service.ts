import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { AuthPayload, AuthUser } from '../shared/types/auth.types';
import { LoginDto, LoginResponseDto } from './dtos/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.usersRepository.findOne({
      where: { email: loginDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('User account is disabled');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    await this.usersRepository.update(user.id, {
      lastLogin: new Date(),
    });

    const payload: AuthPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const expiresIn = 24 * 60 * 60; // 24 hours in seconds
    const token = this.jwtService.sign(payload, { expiresIn });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
      expiresIn,
    };
  }

  async validateToken(token: string): Promise<AuthUser> {
    try {
      const payload = this.jwtService.verify(token) as AuthPayload;
      return {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  async getProfile(userId: string): Promise<AuthUser> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }

  async seedUsers(): Promise<void> {
    const existingUsers = await this.usersRepository.count();
    if (existingUsers > 0) {
      return;
    }

    const saltRounds = 10;
    const users = [
      {
        email: 'admin@licores.local',
        fullName: 'Admin User',
        password: 'admin123',
        role: 'ADMIN' as const,
      },
      {
        email: 'manager@licores.local',
        fullName: 'Manager User',
        password: 'manager123',
        role: 'MANAGER' as const,
      },
      {
        email: 'operator@licores.local',
        fullName: 'Operator User',
        password: 'operator123',
        role: 'OPERATOR' as const,
      },
    ];

    for (const userData of users) {
      const passwordHash = await bcrypt.hash(userData.password, saltRounds);
      const user = this.usersRepository.create({
        email: userData.email,
        fullName: userData.fullName,
        passwordHash,
        role: userData.role,
      });
      await this.usersRepository.save(user);
    }
  }
}
