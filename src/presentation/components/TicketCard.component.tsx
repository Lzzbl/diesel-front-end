import type { Ticket } from '../../domain/entities/Ticket.entity';
// Importamos el tipo para el casting
import type { BaseLocationId } from '../../domain/models/baseDslLocation.model';
// IMPORTANTE: Quitamos el "type" de aquí porque necesitamos el OBJETO real
import { BASE_LABELS } from '../constants/baseTranslation.constant';

interface TicketCardProps {
  ticket: Ticket;
  onSelect: () => void;
}

export default function TicketCard({ ticket, onSelect }: TicketCardProps) {
  // 1. Obtenemos el nombre de la base usando el ID que viene en el ticket
  // Usamos "as BaseLocationId" para que TS sepa que el número coincide con nuestro mapa
  const baseName = BASE_LABELS[ticket.base as BaseLocationId] ?? `Base ${ticket.base}`;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('es-MX', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-4 hover:border-blue-500 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-900">Ticket: {ticket.ticket}</h3>
        <button
          onClick={onSelect}
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 
                     rounded-lg hover:bg-blue-800 transition-colors"
        >
          Seleccionar
        </button>
      </div>
      
      <div className="space-y-1 text-sm text-gray-600">
        <p>
          <span className="font-semibold">Volumen:</span>{' '}
          <span className="text-gray-900">{ticket.volumen.toFixed(4)}</span>
        </p>
        <p>
          <span className="font-semibold">Fecha Despacho:</span>{' '}
          <span className="text-gray-900">{formatDate(ticket.fechaDespacho)}</span>
        </p>
        <p>
          <span className="font-semibold">Bomba:</span>{' '}
          <span className="text-gray-900">{ticket.bomba}</span>
        </p>
        {/* 2. Mostramos el nombre traducido en lugar del ID numérico */}
        <p>
          <span className="font-semibold">Base:</span>{' '}
          <span className="text-gray-900">{baseName}</span>
        </p>
      </div>
    </div>
  );
}