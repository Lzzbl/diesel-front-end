import { useState } from "react";
import { useLogin } from "../hooks/useLogin.hook";

export default function LoginCard() {
  const { login, loading, error } = useLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!username || !password) {
      return;
    }

    try {
      await login(username, password);
      // El AuthContext manejará el cambio de estado automáticamente
    } catch (err) {
      // El error ya está manejado en el hook
      console.error('Error en login:', err);
    }
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white/95 backdrop-blur-sm p-8 shadow-2xl border border-black/20">
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <img 
          src="/LogoDX2023.svg" 
          alt="Dx Logo" 
          className="h-16 w-auto"
        />
      </div>

      {/* Título */}
      <h2 className="text-center text-xl font-semibold text-gray-800 mb-6">
        Iniciar Sesión
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Usuario */}
        <input
          className="w-full mb-4 rounded-lg border border-gray-300 px-4 py-3 text-sm
                     placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
          autoComplete="username"
        />

        {/* Contraseña */}
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-sm
                       placeholder:text-gray-400
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            disabled={loading}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        </div>

        {/* Botón */}
        <button
          type="submit"
          disabled={loading || !username || !password}
          className="w-full rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white
                     hover:bg-blue-800 transition-colors duration-200 
                     disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Cargando...
            </>
          ) : (
            "Iniciar Sesión"
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-center text-sm text-red-600">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}