export interface TicketDTO {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reporterId: string;
  assignedTo?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ITicketRepository {
  createTicket(data: Omit<TicketDTO, 'id'>): Promise<TicketDTO>;
  findAll(): Promise<TicketDTO[]>;
  findById(id: string): Promise<TicketDTO | null>;
  updateStatus(id: string, status: string): Promise<TicketDTO>;
}
