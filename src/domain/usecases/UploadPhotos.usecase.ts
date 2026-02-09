import type { PhotoRepository } from '../repositories/Photo.repository';
import type { PhotoUploadRequest, PhotoUploadResponse } from '../entities/Photo.entity';

export class UploadPhotosUseCase {
  // 1. Declaramos la propiedad fuera del constructor (para evitar el error TS1294)
  private photoRepository: PhotoRepository;

  constructor(photoRepository: PhotoRepository) {
    // 2. Asignación manual
    this.photoRepository = photoRepository;
  }

  // 3. Añadimos el tipo genérico a la Promesa <PhotoUploadResponse>
  async execute(request: PhotoUploadRequest): Promise<PhotoUploadResponse> {
    
    // Validar que se hayan proporcionado exactamente 8 fotos
    if (request.photos.length !== 8) {
      return {
        success: false,
        photos: [],
        message: 'Se requieren exactamente 8 fotos'
      };
    }

    // Validar que cada foto sea válida
    const validationErrors = this.validatePhotos(request);
    if (validationErrors.length > 0) {
      return {
        success: false,
        photos: [],
        message: `Errores de validación: ${validationErrors.join(', ')}`
      };
    }

    // Subir las fotos al backend
    return await this.photoRepository.uploadPhotos(request);
  }

  private validatePhotos(request: PhotoUploadRequest): string[] {
    const errors: string[] = [];
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    request.photos.forEach((photo, index) => {
      // Validar tipo de archivo
      if (!allowedTypes.includes(photo.file.type)) {
        errors.push(`Foto ${index + 1}: Tipo de archivo no permitido. Solo se permiten JPG, PNG y WEBP`);
      }

      // Validar tamaño
      if (photo.file.size > maxSize) {
        errors.push(`Foto ${index + 1}: El tamaño excede el límite de 10MB`);
      }

      // Validar que el archivo tenga contenido
      if (photo.file.size === 0) {
        errors.push(`Foto ${index + 1}: El archivo está vacío`);
      }
    });

    return errors;
  }
}