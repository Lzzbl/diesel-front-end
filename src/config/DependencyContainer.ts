import { PhotoApiRepository } from '../infrastructure/repositories/PhotoApi.repository';
import { UploadPhotosUseCase } from '../domain/usecases/UploadPhotos.usecase';

class DependencyContainer {
  // 1. Declare properties as public so they can be accessed
  public photoRepository: PhotoApiRepository;
  public uploadPhotosUseCase: UploadPhotosUseCase;

  constructor() {
    // 2. Initialize them directly in the constructor to avoid "unused" private method errors
    this.photoRepository = new PhotoApiRepository();
    this.uploadPhotosUseCase = new UploadPhotosUseCase(this.photoRepository);
  }
}

// 3. Create the instance
const container = new DependencyContainer();

// 4. Export the specific use cases you need
export const uploadPhotosUseCase = container.uploadPhotosUseCase;

// Export the container itself if needed elsewhere
export default container;