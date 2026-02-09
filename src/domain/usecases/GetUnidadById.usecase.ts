// domain/usecases/GetUnidadById.usecase.ts
import type { UnidadApiRepository } from "../../infrastructure/repositories/UnidadApi.repository";

export class GetUnidadByIdUseCase {
  // 1. Declaramos la propiedad explícitamente
  private readonly repository: UnidadApiRepository;

  constructor(repository: UnidadApiRepository) {
    // 2. Asignamos manualmente el valor
    this.repository = repository;
  }

  async execute(id: number) {
    return await this.repository.getUnidadById(id);
  }
}