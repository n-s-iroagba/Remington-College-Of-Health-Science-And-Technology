export interface IPaymentService {
  initializeTransaction(amount: number, email: string, reference: string): Promise<string>;
  verifyWebhookSignature(payload: string, signature: string): boolean;
}
