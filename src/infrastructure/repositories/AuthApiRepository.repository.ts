import type { AuthRepository, LoginResponse } from "../../domain/repositories/AuthRepository.repository";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export class AuthApiRepository implements AuthRepository {
  async login(username: string, password: string): Promise<LoginResponse> {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Credenciales inválidas");
      }

      return {
        user: {
          id: data.user.id,
          username: data.user.username,
        },
        token: data.access_token,
      };
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  }
}