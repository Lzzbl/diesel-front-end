import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { Unidad } from '../../domain/entities/Unidad.entity';

interface TicketConfirmationPageProps {
  ticket: Ticket;
  unidad: Unidad;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function TicketConfirmationPage({ 
  ticket, 
  unidad, 
  onCancel, 
  onConfirm 
}: TicketConfirmationPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
      {/* Imagen de fondo */}
      <div className="fixed inset-0 -z-10">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Modal de confirmación */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img 
            src="/LogoDX2023.svg" 
            alt="Dx Logo" 
            className="h-16 w-auto"
          />
        </div>

        {/* Título */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
          Seleccionó el Ticket
        </h2>

        {/* Información del ticket */}
        <div className="text-center mb-4">
          <p className="text-3xl font-bold text-blue-700">{ticket.ticket}</p>
          <p className="text-sm text-gray-600 mt-1">Con el Volumen de carga</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">
            {ticket.volumen.toFixed(4)}
          </p>
        </div>

        {/* Unidad seleccionada */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 text-center mb-2">Unidad seleccionada:</p>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-800">{unidad.code}</p>
            <div className="flex items-center justify-center gap-2 mt-1 text-sm text-gray-600">
              <span>{unidad.plate}</span>
              <span>•</span>
              <span>{unidad.brand}</span>
              <span>•</span>
              <span>{unidad.model}</span>
            </div>
          </div>
        </div>

        {/* Mensaje de confirmación */}
        <p className="text-center text-sm text-gray-600 mb-6">
          ¿Estás seguro de querer continuar?<br />
          Una vez empezado el Proceso se debe Completar!
        </p>

        {/* Botones */}
        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white
                       hover:bg-blue-800 transition-colors"
          >
            CONTINUAR
          </button>
          <button
            onClick={onCancel}
            className="w-full rounded-lg bg-red-500 py-3 text-sm font-semibold text-white
                       hover:bg-red-600 transition-colors"
          >
            CANCELAR
          </button>
        </div>
      </div>
    </div>
  );
}