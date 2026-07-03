import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';

jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'applicant-123', role: 'Applicant' };
    next();
  }
}));

describe('Payment Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/v1/payments/initialize', () => {
    it('should initialize payment successfully', async () => {
      const mockResult = { paymentUrl: 'https://paystack.com/pay/123' };
      jest.spyOn(container.paymentUseCase, 'initializePayment').mockResolvedValue(mockResult as any);

      const response = await request(app)
        .post('/api/v1/payments/initialize')
        .send({ applicationId: 'app-1', amount: 5000 });
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.paymentUseCase.initializePayment).toHaveBeenCalledWith('applicant-123', { applicationId: 'app-1', amount: 5000 });
    });
  });

  describe('POST /api/v1/payments/webhook', () => {
    it('should process webhook successfully', async () => {
      jest.spyOn(container.paymentUseCase, 'processWebhook').mockResolvedValue(undefined as any);

      const response = await request(app)
        .post('/api/v1/payments/webhook')
        .set('x-paystack-signature', 'signature-123')
        .send({ event: 'charge.success', data: { reference: 'ref-123' } });
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(container.paymentUseCase.processWebhook).toHaveBeenCalledWith('signature-123', { event: 'charge.success', data: { reference: 'ref-123' } });
    });
  });
});
