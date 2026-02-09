import type { Unidad } from '../entities/Unidad.entity';

export interface UnidadRepository {
  searchUnidades(query: string): Promise<Unidad[]>;
  getUnidadById(id: number): Promise<Unidad>;
}