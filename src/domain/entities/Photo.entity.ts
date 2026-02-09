export interface Photo {
  id: number;
  ticketId: number;
  vehicleId: number;
  url: string;
  type: PhotoType;
  uploadedAt: Date;
  localFile?: File;
}


export const PhotoType = {
  SAFESEALONEINITIAL: 'SAFESEALONEINITIAL',
  SAFESEALTWOINITIAL: 'SAFESEALTWOINITIAL',
  FUELTANKONE: 'FUELTANKONE',
  FUELTANKTWO: 'FUELTANKTWO',
  SAFESEALONEFINAL: 'SAFESEALONEFINAL',
  SAFESEALTWOFINAL: 'SAFESEALTWOFINAL',
  ECONOMICNUMBER : 'ECONOMICNUMBER',
  LITERSDISPENSARY : 'LITERSDISPENSARY',
} as const;

export type PhotoType = typeof PhotoType[keyof typeof PhotoType];

export interface PhotoUploadRequest {
  ticketId: number;
  ticket: number;
  unidadClave: string;
  vehicleId: number;
  userId: string;
  photos: {
    type: PhotoType;
    file: File;
  }[];
}

export interface PhotoUploadResponse {
  success: boolean;
  message: string;
  // Agregamos los campos que sí devuelve tu backend
  evidenciaId?: string; 
  totalFotos?: number;
  
  // Dejamos photos, pero opcional o sabiendo que vendrá vacío
  photos?: Photo[]; 
}