export default function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenido de carga */}
      <div className="relative z-10 flex flex-col items-center">
        <img 
          src="/LogoDX2023.svg" 
          alt="Dx Logo" 
          className="h-24 w-auto mb-8 animate-pulse"
        />
        <p className="text-gray-600 text-lg font-medium">Cargando...</p>
        
        {/* Spinner */}
        <div className="mt-4">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}