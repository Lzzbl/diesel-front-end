import axios from 'axios';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { TicketRepository } from '../../domain/repositories/Ticket.repository';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export class TicketApiRepository implements TicketRepository {
  private baseUrl: string;

  constructor(baseUrl: string = `${API_URL}`) {
    this.baseUrl = baseUrl;
  }

  async getTickets(): Promise<Ticket[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/tickets`);
      return response.data;
    } catch (error) {
      console.error('Error fetching tickets:', error);
      throw new Error('No se pudieron cargar los tickets');
    }
  }

  async getTicketById(id: string): Promise<Ticket> {
    try {
      const response = await axios.get(`${this.baseUrl}/tickets/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching ticket:', error);
      throw new Error('No se pudo cargar el ticket');
    }
  }
}