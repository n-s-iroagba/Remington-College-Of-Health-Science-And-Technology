import { Request, Response } from 'express';
import { WebhookUseCase } from '../usecases/WebhookUseCase';

export class WebhookController {
  constructor(private webhookUseCase: WebhookUseCase) {}

  getAllWebhooks = async (req: Request, res: Response) => {
    try {
      const webhooks = await this.webhookUseCase.getAllWebhooks();
      res.status(200).json({ success: true, data: webhooks });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  createWebhook = async (req: Request, res: Response) => {
    try {
      const webhook = await this.webhookUseCase.createWebhook(req.body);
      res.status(201).json({ success: true, data: webhook });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  toggleWebhookStatus = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { isActive } = req.body;
      const webhook = await this.webhookUseCase.toggleWebhookStatus(id, isActive);
      res.status(200).json({ success: true, data: webhook });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };
}
