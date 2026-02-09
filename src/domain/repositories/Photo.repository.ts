import type { Photo, PhotoUploadRequest, PhotoUploadResponse } from '../entities/Photo.entity';

export interface PhotoRepository {
  uploadPhotos(request: PhotoUploadRequest): Promise<PhotoUploadResponse>;
  getPhotosByTicket(ticketId: number): Promise<Photo[]>;
  // deletePhoto(photoId: string): Promise<boolean>;
}