import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState, User } from '../../domain/entities/Auth.entity';

interface AuthContextType extends AuthState {
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  isLoading: boolean;  // ← Asegúrate que esta línea esté aquí
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar sesión guardada al iniciar
    const initAuth = () => {
      const token = localStorage.getItem('token');
      const userStr = localStorage.getItem('user');
      
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          setAuthState({
            isAuthenticated: true,
            user,
            token,
          });
        } catch (err) {
          console.error('Error al recuperar sesión', err);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      
      // Usar setTimeout para hacer el cambio asíncrono
      setTimeout(() => setIsLoading(false), 0);
    };

    initAuth();
  }, []);

  const setAuth = (user: User, token: string) => {
    setAuthState({
      isAuthenticated: true,
      user,
      token,
    });
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      token: null,
    });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ ...authState, setAuth, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};