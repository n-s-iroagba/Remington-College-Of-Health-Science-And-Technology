export interface WebhookDTO {
  id: string;
  url: string;
  event: string;
  isActive: boolean;
  secret: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IWebhookRepository {
  createWebhook(data: Omit<WebhookDTO, 'id' | 'secret'>): Promise<WebhookDTO>;
  findAll(): Promise<WebhookDTO[]>;
  toggleStatus(id: string, isActive: boolean): Promise<WebhookDTO>;
}
