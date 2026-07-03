import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();
const { paymentController } = container;

// PAYMENT_INITIALIZE
router.post('/initialize', authenticateJWT, paymentController.paymentInitialize);

// PAYMENT_WEBHOOK
router.post('/webhook', paymentController.paymentWebhook);

export default router;
