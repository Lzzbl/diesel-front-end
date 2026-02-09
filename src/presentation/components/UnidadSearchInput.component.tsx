import { useState, useEffect, useRef } from 'react';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import { useUnidadesSearch } from '../hooks/useUnidadesSearch.hook';

interface UnidadSearchInputProps {
  selectedUnidad: Unidad | null;
  sugestedUnidadCode?: number;
  onSelect: (unidad: Unidad) => void;
  disabled?: boolean;
}

export default function UnidadSearchInput({ 
  selectedUnidad,
  sugestedUnidadCode, 
  onSelect,
  disabled = false
}: UnidadSearchInputProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { unidades, loading, searchUnidades, getUnidadById } = useUnidadesSearch();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // console.log(' - sugestedUnidadCode:', sugestedUnidadCode);

  // --- DECLARACIÓN AQUÍ ---
  // Si hay una unidad seleccionada, mostramos su código. 
  // Si no, mostramos lo que el usuario está escribiendo en el estado local.
  const displayValue = selectedUnidad ? selectedUnidad.code : searchQuery;

  // --- AQUÍ VA EL NUEVO EFECTO DE PRECARGA ---
  const hasLoadedDefault = useRef(false);

useEffect(() => {
  const cargarDefault = async () => {
    // 2. Si ya lo cargamos una vez, o si ya hay una unidad, o si el código es inválido: ABORTAR
    if (hasLoadedDefault.current || !sugestedUnidadCode || selectedUnidad) return;

    try {
      const unidadPrevia = await getUnidadById(sugestedUnidadCode);
      if (unidadPrevia) {
        hasLoadedDefault.current = true; // Marcamos como cargado
        onSelect(unidadPrevia);
      }
    } catch (error) {
      console.error("Error cargando unidad default", error);
    }
  };

  cargarDefault();
}, [sugestedUnidadCode]);// Quitamos dependencias innecesarias
  // ------------------------------------------

  // Debounce para la búsqueda
 // 4. Efecto de Debounce para búsqueda (el que ya tenías)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery && searchQuery.length >= 2) {
        searchUnidades(searchQuery);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Manejar clicks fuera del componente
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (selectedUnidad) {
    onSelect(null as any); 
  }
  
  setSearchQuery(value);
  setIsOpen(true);
  };

  const handleSelect = (unidad: Unidad) => {
    onSelect(unidad);
    setSearchQuery(unidad.code);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSearchQuery('');
    onSelect(null as any); // Limpia la selección
    inputRef.current?.focus();
  };



  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Unidad
      </label>
      
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={displayValue}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          disabled={disabled}
          placeholder="Buscar por código, placa o marca..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pr-20 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
        
        {/* Icono de búsqueda y loading */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {loading && (
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          )}
          
          {searchQuery && !loading && (
            <button
              type="button"
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
            </button>
          )}
          
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
      </div>

      {/* Dropdown de resultados */}
      {isOpen && searchQuery.length >= 2 && (
        <div 
          ref={dropdownRef}
          className="absolute z-20 mt-1 w-full max-h-80 overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg"
        >
          {loading && (
            <div className="px-4 py-3 text-sm text-gray-500 text-center">
              Buscando...
            </div>
          )}

          {!loading && unidades.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500 text-center">
              No se encontraron unidades
            </div>
          )}

          {!loading && unidades.length > 0 && (
            <>
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50 border-b">
                {unidades.length} resultado{unidades.length !== 1 ? 's' : ''} encontrado{unidades.length !== 1 ? 's' : ''}
              </div>
              
              {unidades.map((unidad) => (
                <button
                  key={unidad.vehicleId}
                  type="button"
                  onClick={() => handleSelect(unidad)}
                  className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0
                    ${selectedUnidad?.vehicleId === unidad.vehicleId ? 'bg-blue-100' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{unidad.code}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                          </svg>
                          {unidad.plate}
                        </span>
                        <span>•</span>
                        <span>{unidad.brand}</span>
                        <span>•</span>
                        <span>{unidad.model}</span>
                      </div>
                    </div>
                    
                    {/* Indicador de estado */}
                    <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                      unidad.status === 1 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {unidad.status === 1 ? 'Activo' : 'Inactivo'}
                    </div>
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      )}

      {/* Mensaje de ayuda */}
      {searchQuery.length > 0 && searchQuery.length < 2 && (
        <p className="mt-1 text-xs text-gray-500">
          Escribe al menos 2 caracteres para buscar
        </p>
      )}

      {/* {sugestedUnidadCode !== 0 && sugestedUnidadCode != null && (
        <div className="mensaje">
          El ID de la unidad sugerida es: {sugestedUnidadCode}
        </div>
      )} */}
    </div>
  );
}