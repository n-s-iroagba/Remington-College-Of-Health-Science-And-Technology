import { DomainError, NotFoundError } from '../domain/errors/AppError';
import { ErrorCodes } from '../domain/enums/ErrorCodes';
import { ErrorMessages } from '../domain/enums/ErrorMessages';
import { ApplicationStatus } from '../domain/enums/ApplicationStatus';
import { PaymentStatus } from '../domain/enums/PaymentStatus';
import { PaymentPurpose } from '../domain/enums/PaymentPurpose';
import { IPaymentRepository, PaymentDTO } from '../domain/types/PaymentTypes';
import { IApplicationRepository } from '../infrastructure/repositories/ApplicationRepository';
import { IPaymentService } from '../domain/interfaces/IPaymentService';

export class PaymentUseCase {
  constructor(
    private paymentRepository: IPaymentRepository,
    private applicationRepository: IApplicationRepository,
    private paymentService: IPaymentService
  ) {}

  async initializePayment(data: { applicationId: string, amount: number, purpose: PaymentPurpose, email: string }): Promise<string> {
    const application = await this.applicationRepository.findById(data.applicationId);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }

    const reference = `REF-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const paymentDTO: PaymentDTO = {
      applicationId: data.applicationId,
      amount: data.amount,
      status: PaymentStatus.PENDING,
      reference,
      purpose: data.purpose
    };

    await this.paymentRepository.createPayment(paymentDTO);
    const authUrl = await this.paymentService.initializeTransaction(data.amount, data.email, reference);

    return authUrl;
  }

  async processWebhook(payload: any, signature: string, rawBody: string): Promise<any> {
    const isValid = this.paymentService.verifyWebhookSignature(rawBody, signature);
    if (!isValid) {
      throw new DomainError(ErrorCodes.INVALID_SIGNATURE, ErrorMessages.INVALID_SIGNATURE);
    }

    // Wait for the event to be 'charge.success'
    if (payload.event === 'charge.success') {
      const reference = payload.data.reference;
      const payment = await this.paymentRepository.findByReference(reference);
      
      if (!payment) {
        throw new DomainError(ErrorCodes.PAYMENT_NOT_FOUND, ErrorMessages.PAYMENT_NOT_FOUND);
      }

      if (payment.status !== PaymentStatus.SUCCESS) {
        await this.paymentRepository.updateStatus(payment.id!, PaymentStatus.SUCCESS);
        
        // Find application to update status
        const application = await this.applicationRepository.findById(payment.applicationId);
        if (application) {
          if (payment.purpose === PaymentPurpose.APPLICATION_FEE) {
            await this.applicationRepository.update(application.id!, { status: ApplicationStatus.PAID });
          } else if (payment.purpose === PaymentPurpose.ACCEPTANCE_FEE) {
            await this.applicationRepository.update(application.id!, { status: ApplicationStatus.ACCEPTANCE_PAID });
          }
        }
      }
    }

    return { status: 'success' };
  }
}
