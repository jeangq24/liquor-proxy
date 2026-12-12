export type UserRole = 'ADMIN' | 'MANAGER' | 'OPERATOR';

export interface AuthPayload {
  sub: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}
