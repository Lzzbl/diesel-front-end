import type { PhotoRepository } from '../../domain/repositories/Photo.repository';
import type { Photo, PhotoUploadRequest, PhotoUploadResponse } from '../../domain/entities/Photo.entity';

export class PhotoApiRepository implements PhotoRepository {
  private baseUrl: string;

  constructor(baseUrl: string = import.meta.env.VITE_API_URL || 'http://localhost:4000/api') {
    this.baseUrl = baseUrl;
  }

  // 1. Añadimos el tipo <PhotoUploadResponse>
  async uploadPhotos(request: PhotoUploadRequest): Promise<PhotoUploadResponse> {
    try {
      const formData = new FormData();
      
      formData.append('ticketId', request.ticketId.toString());
      formData.append('ticket', request.ticket.toString());
      formData.append('unidadClave', request.unidadClave);
      formData.append('vehicleId', request.vehicleId.toString());
      formData.append('userId', request.userId);

      request.photos.forEach((photo, index) => {
        formData.append(`photos[${index}][type]`, photo.type);
        
        // SOLUCIÓN: Añadimos el tercer parámetro con la extensión .jpg
        const fileName = `${photo.type}_${Date.now()}.jpg`; 
        formData.append(`photos[${index}][file]`, photo.file, fileName);
      });

      // (Opcional) Debug para ver que sí se está agregando
      formData.forEach((value, key) => {
        if (value instanceof File) {
          console.log(`Campo: ${key} | Archivo: ${value.name}`);
        } else {
          console.log(`${key}: ${value}`);
        }
      });

      formData.forEach((value, key) => {
        if (value instanceof File) {
          console.log(`Campo: ${key} | Archivo: ${value.name} | Tamaño: ${value.size} bytes`);
        } else {
          console.log(`${key}: ${value}`);
        }
      });

      const response = await fetch(`${this.baseUrl}/evidencias`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al subir las fotos');
      }

      // const data = await response.json();
      const jsonResponse = await response.json();
      
      return {
        success: jsonResponse.success,
        message: jsonResponse.message,
        
        // Mapeamos los datos reales del backend
        evidenciaId: jsonResponse.data?.id,
        totalFotos: jsonResponse.data?.totalFotos,
        
        // Devolvemos array vacío para no romper componentes que esperen un array
        photos: [] 
      };

    } catch (error) {
      console.error('Error uploading photos:', error);
      return {
        success: false,
        photos: [],
        message: error instanceof Error ? error.message : 'Error desconocido al subir las fotos'
      };
    }
  }

  // 3. Añadimos el tipo <Photo[]>
  async getPhotosByTicket(ticketId: number): Promise<Photo[]> {
    try {
      const response = await fetch(`${this.baseUrl}/photos/ticket/${ticketId}`);
      
      if (!response.ok) {
        throw new Error('Error al obtener las fotos');
      }

      const data = await response.json();
      
      return data.photos.map((photo: any): Photo => ({ // 4. Tipamos el mapeo a Photo
        id: photo.id,
        url: photo.url,
        type: photo.type,
        uploadedAt: new Date(photo.uploadedAt),
        ticketId: ticketId,       // ✅ Agregamos lo que falta
        vehicleId: photo.vehicleId || 0 // ✅ O lo que venga de la API
      }));
    } catch (error) {
      console.error('Error fetching photos:', error);
      return [];
    }
  }

  // 5. Añadimos el tipo <boolean>
  // async deletePhoto(photoId: string): Promise<boolean> {
  //   try {
  //     const response = await fetch(`${this.baseUrl}/photos/${photoId}`, {
  //       method: 'DELETE'
  //     });

  //     return response.ok;
  //   } catch (error) {
  //     console.error('Error deleting photo:', error);
  //     return false;
  //   }
  // }
}