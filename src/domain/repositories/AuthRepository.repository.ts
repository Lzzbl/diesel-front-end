import type { User } from "../entities/User.entity";

export interface LoginResponse {
  user: User;
  token: string;
}

export interface AuthRepository {
  login(username: string, password: string): Promise<LoginResponse>;
}