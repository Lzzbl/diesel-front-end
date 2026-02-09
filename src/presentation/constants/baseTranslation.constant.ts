// src/presentation/constants/baseTranslations.ts
import { BaseLocation, type BaseLocationId } from '../../domain/models/baseDslLocation.model';

export const BASE_LABELS: Record<BaseLocationId, string> = {
  [BaseLocation.Nuevo_Laredo_RPRD]: 'Nuevo Laredo RPRD',
  [BaseLocation.SLP]: 'SLP',
  [BaseLocation.Silao]: 'Silao',
  [BaseLocation.Nuevo_Laredo_DX]: 'Nuevo Laredo DX',
  [BaseLocation.Ramos]: 'Ramos',
  [BaseLocation.Salinas]: 'Salinas',
};