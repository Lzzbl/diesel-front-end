import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AuthApiRepository } from '../../infrastructure/repositories/AuthApiRepository.repository';

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setAuth } = useAuth();
  
  const authRepository = new AuthApiRepository();

  const login = async (username: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const { user, token } = await authRepository.login(username, password);
      
      // Guarda el usuario y el token por separado
      setAuth(user, token);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al iniciar sesión';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};