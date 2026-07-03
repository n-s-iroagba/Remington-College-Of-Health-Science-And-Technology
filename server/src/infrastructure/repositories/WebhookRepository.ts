import { IWebhookRepository, WebhookDTO } from '../../domain/types/WebhookTypes';
import { WebhookEndpoint } from '../../models/WebhookEndpoint';

export class WebhookRepository implements IWebhookRepository {
  async createWebhook(data: Omit<WebhookDTO, 'id' | 'secret'>): Promise<WebhookDTO> {
    const webhook = await WebhookEndpoint.create(data as any);
    return this.mapToDTO(webhook);
  }

  async findAll(): Promise<WebhookDTO[]> {
    const webhooks = await WebhookEndpoint.findAll();
    return webhooks.map(this.mapToDTO);
  }

  async toggleStatus(id: string, isActive: boolean): Promise<WebhookDTO> {
    const webhook = await WebhookEndpoint.findByPk(id);
    if (!webhook) throw new Error('Webhook not found');
    webhook.isActive = isActive;
    await webhook.save();
    return this.mapToDTO(webhook);
  }

  private mapToDTO(webhook: WebhookEndpoint): WebhookDTO {
    return {
      id: webhook.id,
      url: webhook.url,
      event: webhook.event,
      isActive: webhook.isActive,
      secret: webhook.secret,
      createdAt: webhook.createdAt,
      updatedAt: webhook.updatedAt
    };
  }
}
