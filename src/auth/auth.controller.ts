import { Controller, Post, Body, Get, UseGuards, Request, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, LoginResponseDto } from './dtos/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AuthUser } from '../shared/types/auth.types';
import { ApiResponse } from '../shared/types/response.types';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDto): Promise<ApiResponse<LoginResponseDto>> {
    const data = await this.authService.login(loginDto);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('logout')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async logout(): Promise<ApiResponse<{ message: string }>> {
    return {
      success: true,
      data: { message: 'Logout successful' },
      timestamp: new Date().toISOString(),
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req: any): Promise<ApiResponse<AuthUser>> {
    const user = await this.authService.getProfile(req.user.id);
    return {
      success: true,
      data: user,
      timestamp: new Date().toISOString(),
    };
  }
}
