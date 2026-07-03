export interface ICloudinaryService {
  uploadDocument(buffer: Buffer, folder: string): Promise<string>;
  generateUploadPreset(): Promise<any>;
  getDocumentUrl(publicId: string): Promise<string>;
}

import { v2 as cloudinary } from 'cloudinary';
import { envConfig } from '../config/envConfig';

export class CloudinaryService implements ICloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: envConfig.CLOUDINARY_CLOUD_NAME,
      api_key: 'mocked_api_key',
      api_secret: 'mocked_api_secret'
    });
  }

  async uploadDocument(buffer: Buffer, folder: string): Promise<string> {
    return `https://res.cloudinary.com/demo/image/upload/${folder}/mock_document.pdf`;
  }

  async generateUploadPreset(): Promise<any> {
    return {
      preset: 'remington_preset',
      cloudName: envConfig.CLOUDINARY_CLOUD_NAME || 'demo'
    };
  }

  async getDocumentUrl(publicId: string): Promise<string> {
    return `https://res.cloudinary.com/demo/image/upload/${publicId}.pdf`;
  }
}
