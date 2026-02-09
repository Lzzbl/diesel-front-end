import axios from 'axios';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import type { UnidadRepository } from '../../domain/repositories/Unidad.repository';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export class UnidadApiRepository implements UnidadRepository {
  private baseUrl: string;

  constructor(baseUrl: string = `${API_URL}`) {
    this.baseUrl = baseUrl;
  }

  async searchUnidades(query: string): Promise<Unidad[]> {
    try {
      if (!query || query.trim().length < 2) {
        return [];
      }

      const response = await axios.get(`${this.baseUrl}/vehicles/search`, {
        params: { terms: query }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error searching unidades:', error);
      throw new Error('No se pudieron cargar las unidades');
    }
  }

  async getUnidadById(id: number): Promise<Unidad> {
    try {
      const response = await axios.get(`${this.baseUrl}/vehicles/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching unidad:', error);
      throw new Error('No se pudo cargar la unidad');
    }
  }
}