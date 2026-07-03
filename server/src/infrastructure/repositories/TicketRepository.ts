import { ITicketRepository, TicketDTO } from '../../domain/types/TicketTypes';
import { Ticket } from '../../models/Ticket';

export class TicketRepository implements ITicketRepository {
  async createTicket(data: Omit<TicketDTO, 'id'>): Promise<TicketDTO> {
    const ticket = await Ticket.create(data as any);
    return this.mapToDTO(ticket);
  }

  async findAll(): Promise<TicketDTO[]> {
    const tickets = await Ticket.findAll({ order: [['createdAt', 'DESC']] });
    return tickets.map(this.mapToDTO);
  }

  async findById(id: string): Promise<TicketDTO | null> {
    const ticket = await Ticket.findByPk(id);
    return ticket ? this.mapToDTO(ticket) : null;
  }

  async updateStatus(id: string, status: string): Promise<TicketDTO> {
    const ticket = await Ticket.findByPk(id);
    if (!ticket) throw new Error('Ticket not found');
    ticket.status = status;
    await ticket.save();
    return this.mapToDTO(ticket);
  }

  private mapToDTO(ticket: Ticket): TicketDTO {
    return {
      id: ticket.id,
      title: ticket.title,
      description: ticket.description,
      status: ticket.status as any,
      priority: ticket.priority as any,
      reporterId: ticket.reporterId,
      assignedTo: ticket.assignedTo || undefined,
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt
    };
  }
}
