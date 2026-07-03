import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { webhookController } = container;

router.use(authenticateJWT);
router.use(requireRoles([Roles.SYSTEM_ADMIN, Roles.HEAD_ICT]));

router.get('/', webhookController.getAllWebhooks);
router.post('/', webhookController.createWebhook);
router.patch('/:id/status', webhookController.toggleWebhookStatus);

export default router;
