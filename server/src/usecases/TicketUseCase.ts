import { ITicketRepository, TicketDTO } from '../domain/types/TicketTypes';

export class TicketUseCase {
  constructor(private ticketRepository: ITicketRepository) {}

  async createTicket(data: Omit<TicketDTO, 'id'>): Promise<TicketDTO> {
    return this.ticketRepository.createTicket(data);
  }

  async getAllTickets(): Promise<TicketDTO[]> {
    return this.ticketRepository.findAll();
  }

  async getTicketById(id: string): Promise<TicketDTO | null> {
    return this.ticketRepository.findById(id);
  }

  async updateTicketStatus(id: string, status: string): Promise<TicketDTO> {
    return this.ticketRepository.updateStatus(id, status);
  }
}
