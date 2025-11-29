export interface Company {
  id: string;
  name: string;
  ruc: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  rolId: number;
}

export enum RoleType {
  ADMIN = "ADMIN",
  SERVER = "USER",
  COOK = "COOK",
}

type RoleName = keyof typeof RoleType;

export interface Role {
  id: number;
  name: RoleName;
  description?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
