import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth.service';
import { User } from '../entities/user.entity';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;
  let userRepository: any;

  const mockUser = {
    id: 'test-user-id',
    email: 'admin@licores.local',
    fullName: 'Admin User',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'ADMIN' as const,
    isActive: true,
    lastLogin: null,
  };

  beforeEach(async () => {
    userRepository = {
      findOne: vi.fn(),
      update: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      save: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            sign: vi.fn((payload) => 'test-token'),
            verify: vi.fn((token) => ({ sub: mockUser.id, email: mockUser.email, role: mockUser.role })),
          },
        },
        {
          provide: getRepositoryToken(User),
          useValue: userRepository,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
  });

  describe('login', () => {
    it('should return token and user data on valid credentials', async () => {
      userRepository.findOne.mockResolvedValue(mockUser);
      userRepository.update.mockResolvedValue({ affected: 1 });

      const result = await service.login({
        email: 'admin@licores.local',
        password: 'admin123',
      });

      expect(result.token).toBe('test-token');
      expect(result.user.id).toBe(mockUser.id);
      expect(result.user.email).toBe(mockUser.email);
      expect(result.user.role).toBe('ADMIN');
      expect(result.expiresIn).toBe(24 * 60 * 60);
    });

    it('should throw on user not found', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email: 'unknown@licores.local', password: 'password' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw on invalid password', async () => {
      userRepository.findOne.mockResolvedValue(mockUser);

      await expect(
        service.login({ email: 'admin@licores.local', password: 'wrong' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw on inactive user', async () => {
      const inactiveUser = { ...mockUser, isActive: false };
      userRepository.findOne.mockResolvedValue(inactiveUser);

      await expect(
        service.login({ email: 'admin@licores.local', password: 'admin123' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('getProfile', () => {
    it('should return user profile', async () => {
      userRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.getProfile(mockUser.id);

      expect(result.id).toBe(mockUser.id);
      expect(result.email).toBe(mockUser.email);
      expect(result.role).toBe('ADMIN');
    });

    it('should throw when user not found', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(service.getProfile('nonexistent')).rejects.toThrow(UnauthorizedException);
    });
  });
});
