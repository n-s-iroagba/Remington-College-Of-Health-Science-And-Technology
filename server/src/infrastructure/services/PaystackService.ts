import { IPaymentService } from '../../domain/interfaces/IPaymentService';
import crypto from 'crypto';
import axios from 'axios';
import { envConfig } from '../config/envConfig';

export class PaystackService implements IPaymentService {
  private secretKey = envConfig.PAYSTACK_SECRET_KEY || 'sk_test_mocked_key';
  private baseUrl = 'https://api.paystack.co';

  async initializeTransaction(amount: number, email: string, reference: string): Promise<string> {
    // If not configured, return a mock URL
    if (this.secretKey === 'sk_test_mocked_key') {
      return `https://checkout.paystack.com/mock_${reference}`;
    }

    try {
      const response = await axios.post(
        `${this.baseUrl}/transaction/initialize`,
        {
          email,
          amount: Math.round(amount * 100), // convert to kobo
          reference,
        },
        {
          headers: {
            Authorization: `Bearer ${this.secretKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.data.authorization_url;
    } catch (error) {
      console.error('Paystack initialization error', error);
      throw new Error('Failed to initialize payment gateway');
    }
  }

  verifyWebhookSignature(payload: string, signature: string): boolean {
    const hash = crypto.createHmac('sha512', this.secretKey).update(payload).digest('hex');
    return hash === signature;
  }
}
