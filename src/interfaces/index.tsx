export interface Company {
  id: number;
  name: string;
  ruc: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  roleId: number;
}

export enum RoleType {
  ADMIN = "ADMIN",
  SERVER = "USER",
  COOK = "COOK",
}

type RoleName = keyof typeof RoleType;

export interface Role {
  id: number;
  name: RoleName | string;
  description?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
