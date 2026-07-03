import { Request, Response, NextFunction } from 'express';
import { PaymentController } from '../../../src/controllers/payment.controller';
import { PaymentUseCase } from '../../../src/usecases/PaymentUseCase';

jest.mock('../../../src/usecases/PaymentUseCase');

describe('PaymentController', () => {
  let paymentController: PaymentController;
  let mockUseCase: jest.Mocked<PaymentUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new PaymentUseCase(
      {} as any,
      {} as any,
      {} as any
    ) as jest.Mocked<PaymentUseCase>;
    paymentController = new PaymentController(mockUseCase);

    req = {
      user: { id: 'applicant-123', role: 'Applicant' },
      body: {},
      params: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();
  });

  describe('paymentInitialize', () => {
    it('should initialize payment successfully', async () => {
      req.body = { applicationId: 'app-1', amount: 5000 };
      const mockResult = { paymentUrl: 'https://paystack.com/pay/123' };
      mockUseCase.initializePayment.mockResolvedValue(mockResult as any);

      await paymentController.paymentInitialize(req as Request, res as Response, next);

      expect(mockUseCase.initializePayment).toHaveBeenCalledWith('applicant-123', req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      const error = new Error('Database Error');
      mockUseCase.initializePayment.mockRejectedValue(error);

      await paymentController.paymentInitialize(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('paymentWebhook', () => {
    it('should process webhook successfully', async () => {
      req.headers = { 'x-paystack-signature': 'signature-123' };
      req.body = { event: 'charge.success', data: { reference: 'ref-123' } };
      mockUseCase.processWebhook.mockResolvedValue(undefined as any);

      await paymentController.paymentWebhook(req as Request, res as Response, next);

      expect(mockUseCase.processWebhook).toHaveBeenCalledWith('signature-123', req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', message: 'Webhook processed successfully' });
    });

    it('should call next on error', async () => {
      const error = new Error('Validation Error');
      mockUseCase.processWebhook.mockRejectedValue(error);

      await paymentController.paymentWebhook(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
