import { Injectable } from '@nestjs/common';

type Permission = string;

interface RolePermissions {
  [key: string]: Permission[];
}

const ROLE_PERMISSIONS: RolePermissions = {
  ADMIN: ['*'],
  MANAGER: [
    'catalog:read',
    'catalog:write',
    'inventory:read',
    'inventory:write',
    'orders:read',
    'orders:update-status',
    'orders:process-payment',
    'orders:refund',
  ],
  OPERATOR: [
    'catalog:read',
    'inventory:read',
    'inventory:write',
    'orders:read',
    'orders:update-status',
  ],
};

@Injectable()
export class PermissionsService {
  hasPermission(role: string, permission: string): boolean {
    const perms = ROLE_PERMISSIONS[role] || [];
    return perms.includes('*') || perms.includes(permission);
  }

  getPermissions(role: string): Permission[] {
    return ROLE_PERMISSIONS[role] || [];
  }
}
