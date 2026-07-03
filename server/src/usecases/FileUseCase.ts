import { ICloudinaryService } from '../infrastructure/services/CloudinaryService';

export class FileUseCase {
  constructor(private cloudinaryService: ICloudinaryService) {}

  async getUploadPreset(): Promise<any> {
    return this.cloudinaryService.generateUploadPreset();
  }
}