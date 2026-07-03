import { Request, Response, NextFunction } from 'express';
import { PaymentUseCase } from '../usecases/PaymentUseCase';

export class PaymentController {
  constructor(private paymentUseCase: PaymentUseCase) {}

  paymentInitialize = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.paymentUseCase.initializePayment(req.body);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  paymentWebhook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const signature = req.headers['x-paystack-signature'] as string;
      const rawBody = (req as any).rawBody ? (req as any).rawBody.toString() : JSON.stringify(req.body);
      const result = await this.paymentUseCase.processWebhook(req.body, signature, rawBody);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
