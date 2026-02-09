// src/domain/models/BaseLocation.ts

export const BaseLocation = {
  Nuevo_Laredo_RPRD: 1,
  SLP: 2,
  Silao: 3,
  Nuevo_Laredo_DX: 4,
  Ramos: 5,
  Salinas: 6,
} as const;

// Este tipo extrae los valores (1 | 2 | 3 | 4 | 5)
export type BaseLocationId = typeof BaseLocation[keyof typeof BaseLocation];