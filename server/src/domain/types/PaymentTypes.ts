import { PaymentStatus } from '../enums/PaymentStatus';
import { PaymentPurpose } from '../enums/PaymentPurpose';

export interface PaymentDTO {
  id?: string;
  applicationId: string;
  amount: number;
  status: PaymentStatus;
  reference: string;
  purpose: PaymentPurpose;
}

export interface IPaymentRepository {
  createPayment(data: PaymentDTO): Promise<PaymentDTO>;
  findByReference(reference: string): Promise<PaymentDTO | null>;
  updateStatus(id: string, status: PaymentStatus): Promise<PaymentDTO>;
}
