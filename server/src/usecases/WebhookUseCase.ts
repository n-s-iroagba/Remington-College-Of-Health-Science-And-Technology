import { IWebhookRepository, WebhookDTO } from '../domain/types/WebhookTypes';

export class WebhookUseCase {
  constructor(private webhookRepository: IWebhookRepository) {}

  async createWebhook(data: Omit<WebhookDTO, 'id' | 'secret'>): Promise<WebhookDTO> {
    return this.webhookRepository.createWebhook(data);
  }

  async getAllWebhooks(): Promise<WebhookDTO[]> {
    return this.webhookRepository.findAll();
  }

  async toggleWebhookStatus(id: string, isActive: boolean): Promise<WebhookDTO> {
    return this.webhookRepository.toggleStatus(id, isActive);
  }
}
