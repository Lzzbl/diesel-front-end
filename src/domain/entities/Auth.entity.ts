import type { User } from './User.entity';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

export type { User };