import { Router } from 'express';
import authRoutes from './auth.routes';
import adminRoutes from './admin.routes';
import applicationRoutes from './application.routes';
import academicRoutes from './academic.routes';
import paymentRoutes from './payment.routes';
import documentRoutes from './document.routes';
import fileRoutes from './file.routes';
import ticketRoutes from './ticket.routes';
import webhookRoutes from './webhook.routes';
import venueRoutes from './venue.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin/users', adminRoutes);
router.use('/applications', applicationRoutes);
router.use('/academic', academicRoutes);
router.use('/payments', paymentRoutes);
router.use('/applications', documentRoutes);
router.use('/payments', documentRoutes);
router.use('/files', fileRoutes);
router.use('/tickets', ticketRoutes);
router.use('/webhooks', webhookRoutes);
router.use('/venues', venueRoutes);

export default router;
