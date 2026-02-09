import type { Ticket } from '../entities/Ticket.entity';

export interface TicketRepository {
  getTickets(): Promise<Ticket[]>;
  getTicketById(id: string): Promise<Ticket>;
}