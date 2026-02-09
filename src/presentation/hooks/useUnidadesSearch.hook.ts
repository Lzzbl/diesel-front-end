import { useState } from 'react';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import { SearchUnidadesUseCase } from '../../domain/usecases/SearchUnidades.usecase';
import { UnidadApiRepository } from '../../infrastructure/repositories/UnidadApi.repository';
import { GetUnidadByIdUseCase } from '../../domain/usecases/GetUnidadById.usecase';

export const useUnidadesSearch = () => {
  const [unidades, setUnidades] = useState<Unidad[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchUnidades = async (query: string) => {
    if (!query || query.trim().length < 2) {
      setUnidades([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const unidadRepository = new UnidadApiRepository();
      const searchUnidadesUseCase = new SearchUnidadesUseCase(unidadRepository);
      
      const data = await searchUnidadesUseCase.execute(query);
      setUnidades(data);
    } catch (err) {
      console.error('Error en useUnidadesSearch:', err);
      setError(err instanceof Error ? err.message : 'Error al buscar unidades');
      setUnidades([]);
    } finally {
      setLoading(false);
    }
  };

  const getUnidadById = async (id: number): Promise<Unidad | null> => {
    try {
      setLoading(true);
      const repo = new UnidadApiRepository();
      const useCase = new GetUnidadByIdUseCase(repo);
      return await useCase.execute(id);
    } catch (error) {
      console.error(error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { unidades, loading, error, searchUnidades, getUnidadById };
};