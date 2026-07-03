import { IPaymentRepository, PaymentDTO } from '../../domain/types/PaymentTypes';
import { PaymentStatus } from '../../domain/enums/PaymentStatus';
import { PaymentPurpose } from '../../domain/enums/PaymentPurpose';
import { Payment } from '../../models/Payment';

export class PaymentRepository implements IPaymentRepository {
  async createPayment(data: PaymentDTO): Promise<PaymentDTO> {
    const payment = await Payment.create(data as any);
    return this.mapToDTO(payment);
  }

  async findByReference(reference: string): Promise<PaymentDTO | null> {
    const payment = await Payment.findOne({ where: { reference } });
    if (!payment) return null;
    return this.mapToDTO(payment);
  }

  async updateStatus(id: string, status: PaymentStatus): Promise<PaymentDTO> {
    const payment = await Payment.findByPk(id);
    if (!payment) throw new Error('Payment not found');
    payment.status = status;
    await payment.save();
    return this.mapToDTO(payment);
  }

  private mapToDTO(payment: Payment): PaymentDTO {
    return {
      id: payment.id,
      applicationId: payment.applicationId,
      amount: payment.amount,
      status: payment.status as PaymentStatus,
      reference: payment.reference,
      purpose: payment.purpose as PaymentPurpose
    };
  }
}
