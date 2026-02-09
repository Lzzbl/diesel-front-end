import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onSearch: (query: string) => void;
  onRefresh?: () => void | Promise<void>; // Nueva prop para manejar el refresh
}

export default function Navbar({ onSearch, onRefresh }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { logout } = useAuth();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };
  
  const handleRefreshClick = async () => {
    console.log('Refreshing ticket list');
    setIsRefreshing(true);
    setSearchQuery('');
    onSearch('');
    
    try {
      if (onRefresh) {
        await onRefresh();
      }
    } finally {
      // Mantener el spinner por al menos 500ms para mejor UX
      setTimeout(() => {
        setIsRefreshing(false);
      }, 500);
    }
  };

  return (
    <>
      {/* Overlay de carga */}
      {isRefreshing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4 shadow-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
            <p className="text-gray-700 font-medium">Actualizando tickets...</p>
          </div>
        </div>
      )}

      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="/LogoDX2023.svg" 
                alt="Dx Logo" 
                className="h-10 w-auto"
              />
            </div>

            {/* Buscador */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar Ticket"
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 text-sm
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg 
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <button
              onClick={handleRefreshClick}
              disabled={isRefreshing}
              className="p-2 text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors mr-4 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Actualizar lista"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 11-3-6.7" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
            </button>

            {/* Botón logout */}
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}