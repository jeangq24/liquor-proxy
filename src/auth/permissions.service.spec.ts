import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsService } from '../permissions.service';

describe('PermissionsService', () => {
  let service: PermissionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PermissionsService],
    }).compile();

    service = module.get<PermissionsService>(PermissionsService);
  });

  describe('hasPermission', () => {
    it('should grant all permissions to ADMIN', () => {
      expect(service.hasPermission('ADMIN', 'catalog:read')).toBe(true);
      expect(service.hasPermission('ADMIN', 'orders:process-payment')).toBe(true);
      expect(service.hasPermission('ADMIN', 'any-permission')).toBe(true);
    });

    it('should grant correct permissions to MANAGER', () => {
      expect(service.hasPermission('MANAGER', 'catalog:read')).toBe(true);
      expect(service.hasPermission('MANAGER', 'inventory:write')).toBe(true);
      expect(service.hasPermission('MANAGER', 'orders:process-payment')).toBe(true);
    });

    it('should deny some permissions to MANAGER', () => {
      expect(service.hasPermission('MANAGER', 'admin:users')).toBe(false);
    });

    it('should grant correct permissions to OPERATOR', () => {
      expect(service.hasPermission('OPERATOR', 'catalog:read')).toBe(true);
      expect(service.hasPermission('OPERATOR', 'inventory:write')).toBe(true);
      expect(service.hasPermission('OPERATOR', 'orders:read')).toBe(true);
    });

    it('should deny payment processing to OPERATOR', () => {
      expect(service.hasPermission('OPERATOR', 'orders:process-payment')).toBe(false);
    });

    it('should return false for unknown role', () => {
      expect(service.hasPermission('UNKNOWN', 'any-permission')).toBe(false);
    });
  });

  describe('getPermissions', () => {
    it('should return all permissions for ADMIN', () => {
      const perms = service.getPermissions('ADMIN');
      expect(perms).toContain('*');
    });

    it('should return specific permissions for MANAGER', () => {
      const perms = service.getPermissions('MANAGER');
      expect(perms).toContain('catalog:read');
      expect(perms).toContain('orders:process-payment');
    });

    it('should return empty array for unknown role', () => {
      const perms = service.getPermissions('UNKNOWN');
      expect(perms).toEqual([]);
    });
  });
});
