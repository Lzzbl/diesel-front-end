import { useState } from 'react';
import Navbar from '../components/Navbar.component';
import TicketCard from '../components/TicketCard.component';
import TicketDetailsPage from './TicketDetails.page';
import TicketConfirmationPage from './TicketConfirmation.page';
import { useTickets } from '../hooks/useTickets.hook';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { Unidad } from '../../domain/entities/Unidad.entity';

type ViewState = 'list' | 'details' | 'confirmation';

export default function DashboardPage() {
  const { tickets, loading, error, refetch } = useTickets();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<ViewState>('list');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedUnidad, setSelectedUnidad] = useState<Unidad | null>(null);

  const filteredTickets = tickets.filter(ticket => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase().trim();
    return (
      (ticket.ticket || '').toString().toLowerCase().includes(query) ||
      (ticket.volumen || '').toString().toLowerCase().includes(query) ||
      (ticket.bomba || '').toString().toLowerCase().includes(query)
    );
  });

  const handleSelectTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setCurrentView('details');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedTicket(null);
    setSelectedUnidad(null);
  };

  const handleConfirm = () => {
    alert('Proceso confirmado!');
    handleBackToList();
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 1. FONDO FIJO (Siempre presente) */}
      <div className="fixed inset-0 -z-10">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* 2. NAVBAR (Siempre presente) */}
      <Navbar onSearch={setSearchQuery} onRefresh={refetch} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* --- VISTA DE DETALLES --- */}
        {currentView === 'details' && selectedTicket && (
          <TicketDetailsPage
            ticket={selectedTicket}
            onBack={handleBackToList}
            onRefresh={refetch} // <-- Esto actualizará la lista al terminar
          />
        )}

        {/* --- VISTA DE CONFIRMACIÓN --- */}
        {currentView === 'confirmation' && selectedTicket && selectedUnidad && (
          <TicketConfirmationPage
            ticket={selectedTicket}
            unidad={selectedUnidad}
            onCancel={handleBackToList}
            onConfirm={handleConfirm}
          />
        )}

        {/* --- VISTA DE LISTA (Solo se muestra si estamos en modo list) --- */}
        {currentView === 'list' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Tickets Disponibles</h2>
              <p className="text-gray-600 mt-1">
                {filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''} encontrado{filteredTickets.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Manejo de Loading y Error DENTRO de la lista */}
            {loading ? (
              <div className="flex flex-col items-center py-20">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-600 font-semibold">Cargando tickets...</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-xl p-8 shadow-lg max-w-md mx-auto text-center">
                <p className="text-red-500 font-semibold mb-4">{error}</p>
                <button onClick={() => refetch()} className="bg-blue-700 text-white px-6 py-2 rounded-lg">
                  Reintentar
                </button>
              </div>
            ) : filteredTickets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTickets.map((ticket) => (
                  <TicketCard
                    key={ticket.id}
                    ticket={ticket}
                    onSelect={() => handleSelectTicket(ticket)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg font-medium">No hay tickets disponibles</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}