import { ICloudinaryService } from '../infrastructure/services/CloudinaryService';

export class DocumentUseCase {
  constructor(private cloudinaryService: ICloudinaryService) {}

  async getExamSlip(applicationId: string): Promise<any> {
    const url = await this.cloudinaryService.getDocumentUrl(`documents/exam-slip/${applicationId}`);
    return {
      url,
      generatedAt: new Date().toISOString()
    };
  }

  async getAdmissionLetter(applicationId: string): Promise<any> {
    const url = await this.cloudinaryService.getDocumentUrl(`documents/admission-letter/${applicationId}`);
    return {
      url,
      generatedAt: new Date().toISOString()
    };
  }

  async getReceipt(paymentId: string): Promise<any> {
    const url = await this.cloudinaryService.getDocumentUrl(`documents/receipt/${paymentId}`);
    return {
      url,
      generatedAt: new Date().toISOString()
    };
  }
}
