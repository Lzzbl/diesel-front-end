import type { Unidad } from '../entities/Unidad.entity';
import type { UnidadRepository } from '../repositories/Unidad.repository';

export class SearchUnidadesUseCase {
  private unidadRepository: UnidadRepository;

  constructor(unidadRepository: UnidadRepository) {
    this.unidadRepository = unidadRepository;
  }

  async execute(query: string): Promise<Unidad[]> {
    return await this.unidadRepository.searchUnidades(query);
  }
}