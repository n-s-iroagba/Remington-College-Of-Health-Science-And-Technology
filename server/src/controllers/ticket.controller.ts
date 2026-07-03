import { Request, Response } from 'express';
import { TicketUseCase } from '../usecases/TicketUseCase';

export class TicketController {
  constructor(private ticketUseCase: TicketUseCase) {}

  getAllTickets = async (req: Request, res: Response) => {
    try {
      const tickets = await this.ticketUseCase.getAllTickets();
      res.status(200).json({ success: true, data: tickets });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  createTicket = async (req: Request, res: Response) => {
    try {
      const payload = {
        ...req.body,
        reporterId: req.user?.id // Assuming auth middleware sets req.user
      };
      const ticket = await this.ticketUseCase.createTicket(payload);
      res.status(201).json({ success: true, data: ticket });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  updateTicketStatus = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const ticket = await this.ticketUseCase.updateTicketStatus(id, status);
      res.status(200).json({ success: true, data: ticket });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };
}
