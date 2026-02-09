import type { Ticket } from '../entities/Ticket.entity';
import type { TicketRepository } from '../repositories/Ticket.repository';

export class GetTicketsUseCase {
  private ticketRepository: TicketRepository;

  constructor(ticketRepository: TicketRepository) {
    this.ticketRepository = ticketRepository;
  }

  async execute(): Promise<Ticket[]> {
    return await this.ticketRepository.getTickets();
  }
}