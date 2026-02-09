import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import { GetTicketsUseCase } from '../../domain/usecases/GetTickets.usecase';
import { TicketApiRepository } from '../../infrastructure/repositories/TicketApi.repository';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const ticketRepository = useMemo(() => new TicketApiRepository(), []);
  const getTicketsUseCase = useMemo(() => new GetTicketsUseCase(ticketRepository), [ticketRepository]);

  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getTicketsUseCase.execute();
      setTickets(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los tickets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [getTicketsUseCase]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  return { tickets, loading, error, refetch: fetchTickets };
};