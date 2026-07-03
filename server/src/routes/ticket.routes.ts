import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { ticketController } = container;

router.use(authenticateJWT);

router.get('/', requireRoles([Roles.ICT_OFFICER, Roles.SYSTEM_ADMIN]), ticketController.getAllTickets);
router.post('/', ticketController.createTicket);
router.patch('/:id/status', requireRoles([Roles.ICT_OFFICER, Roles.SYSTEM_ADMIN]), ticketController.updateTicketStatus);

export default router;
