import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '@/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
  let authService: AuthService;
  let prisma: PrismaService;

  const mockPrisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    refreshToken: {
      create: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
  };

  const mockJwtService = {
    sign: jest.fn(() => 'mock-access-token'),
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('login', () => {
    it('should throw UnauthorizedException for invalid credentials', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);
      await expect(authService.login('test@test.com', 'password')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should return user and tokens on successful login', async () => {
      const mockUser = {
        id: '1',
        email: 'test@test.com',
        passwordHash: '$2a$12$mockhash',
        firstName: 'Test',
        lastName: 'User',
        role: 'STUDENT',
        status: 'ACTIVE',
        avatarUrl: null,
        schoolId: null,
        lockedUntil: null,
        failedLoginCount: 0,
      };

      mockPrisma.user.findUnique.mockResolvedValue(mockUser);
      jest.spyOn(require('bcryptjs'), 'compare').mockResolvedValue(true);

      const result = await authService.login('test@test.com', 'password');
      expect(result.user.email).toBe('test@test.com');
      expect(result.tokens.accessToken).toBe('mock-access-token');
    });
  });
});
