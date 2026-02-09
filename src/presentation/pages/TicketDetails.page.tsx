import { useState } from 'react';
import TicketPhotoWorkflow from '../components/TicketPhotoWorkflow.component';
import { uploadPhotosUseCase } from '../../config/DependencyContainer';
import type { PhotoType } from '../../domain/entities/Photo.entity';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import UnidadSearchInput from '../components/UnidadSearchInput.component';
import { BASE_LABELS } from '../constants/baseTranslation.constant';
import type { BaseLocationId } from '../../domain/models/baseDslLocation.model';
import { useNavigate } from 'react-router-dom'; // <--- Añadir import
import { useAuth } from '../contexts/AuthContext'; // <--- Importar el hook de autenticación

// interface ProcessResult {
//   unidad: Unidad;
// }

interface TicketDetailsProps {
  ticket: Ticket;
  onBack: () => void;
  onRefresh?: () => void; // <--- Nueva prop opcional
}

// Helper for date formatting
const formatDate = (dateString: string) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString();
};


export default function TicketDetailsPage({ ticket, onBack, onRefresh,}: TicketDetailsProps) {
  const navigate = useNavigate();
  const { user } = useAuth(); // Obtenemos el usuario del contexto global
  const [selectedUnidad, setSelectedUnidad] = useState<Unidad | null>(null);
  const [showWorkflow, setShowWorkflow] = useState(false);

  // Estado para el mensaje de éxito elegante
  const [isSuccess, setIsSuccess] = useState(false);

  const handleWorkflowComplete = () => {
  setIsSuccess(true); // Mostramos el mensaje elegante

  // Esperamos los 2 segundos para que el usuario vea el check verde
  setTimeout(() => {
    // 1. Forzamos la navegación por URL (opcional pero recomendado)
    
    // 1. Ejecutamos el refetch ANTES de volver
      // Esto disparará la carga de datos frescos en el Dashboard
      if (onRefresh) {
        onRefresh();
      }
      navigate('/', { replace: true });
    // 2. LA CLAVE: Llamamos a onBack() 
    // Esto obligará al Dashboard a poner 'selectedTicket' en null 
    // y regresará automáticamente a la lista de tickets.
    onBack(); 
    
    // Si quieres ser aún más drástico para limpiar todo:
    // window.location.reload(); 
  }, 2000);
};

  const handleContinue = () => {
    if (selectedUnidad) {
      setShowWorkflow(true);
    }
  };

  
  const baseName = BASE_LABELS[ticket.base as BaseLocationId] ?? `Base ${ticket.base}`;

 // 2. Lógica de subida con ID de usuario real
  const handlePhotoUpload = async (photos: { type: PhotoType; file: File }[]) => {
    if (!selectedUnidad) {
      return { success: false, message: 'No se ha seleccionado una unidad.' };
    }

    // Intentamos obtener el ID del contexto, si no, del localStorage (fallback)
    const userId = user?.id || JSON.parse(localStorage.getItem('user') || '{}').id;

    if (!userId) {
      return {
        success: false,
        message: 'No se encontró una sesión válida. Inicie sesión de nuevo.'
      };
    }

    try {
      const result = await uploadPhotosUseCase.execute({
        ticketId: ticket.id,
        ticket: ticket.ticket,
        unidadClave: selectedUnidad.code,
        vehicleId: selectedUnidad.vehicleId,
        userId: userId, // ✅ ID Dinámico enviado al Backend
        photos
      });
      
      return result; 
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Error al subir las fotos'
      };
    }
  };

// ✅ VISTA DE ÉXITO (Lo que se ve justo antes de irse al inicio)
  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
        <div className="flex flex-col items-center animate-bounce">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">¡Envío Exitoso!</h2>
          <p className="text-gray-500 mt-2">Redirigiendo al inicio...</p>
        </div>
      </div>
    );
  }

  // ✅ VISTA DEL WORKFLOW (CON CORRECCIONES DE TIPADO)
  // ✅ VISTA DEL WORKFLOW
  if (showWorkflow && selectedUnidad) {
    return (
      <TicketPhotoWorkflow
        ticket={ticket}
        unidad={selectedUnidad}
        onComplete={handleWorkflowComplete} // Llamamos a nuestra nueva función
        onCancel={() => setShowWorkflow(false)}
        onUploadPhotos={handlePhotoUpload}
      />
    );
  }

  // ✅ VISTA PRINCIPAL
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <img src="/LogoDX2023.svg" alt="Dx Logo" className="h-10 w-auto" />
            </div>
            <h1 className="text-xl font-semibold text-gray-800">Detalles del Ticket</h1>
            <div className="w-10"></div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="border-b border-gray-200 pb-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">DETALLES DE LA CARGA</h2>
            <p className="text-sm text-gray-500 mt-1">CARGA DE DIESEL</p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Ticket</label>
              <input type="text" value={ticket.ticket} readOnly className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm cursor-not-allowed" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha Despacho</label>
              <input type="text" value={formatDate(ticket.fechaDespacho)} readOnly className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm cursor-not-allowed" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Bomba</label>
              <input type="text" value={ticket.bomba} readOnly className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm cursor-not-allowed" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Base</label>
              <input type="text" value={baseName} readOnly className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm cursor-not-allowed" />
            </div>

            <UnidadSearchInput
              selectedUnidad={selectedUnidad}
              onSelect={setSelectedUnidad}
              sugestedUnidadCode={ticket.idUnidadTag}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={onBack}
              className="w-full rounded-lg border-2 border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              VOLVER
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedUnidad}
              className="w-full rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              SUBIR EVIDENCIAS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}