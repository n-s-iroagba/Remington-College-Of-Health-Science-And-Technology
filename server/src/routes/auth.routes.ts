import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();
const { authController } = container;

// AUTH_REGISTER
router.post('/register', authController.register);

// AUTH_LOGIN
router.post('/login', authController.login);

// AUTH_REFRESH
router.post('/refresh-token', authController.refreshToken);

// AUTH_FORGOT_PASSWORD
router.post('/forgot-password', authController.forgotPassword);

// AUTH_RESET_PASSWORD
router.post('/reset-password', authController.resetPassword);

// AUTH_ME
router.get('/me', authenticateJWT, authController.me);

// AUTH_VERIFY_EMAIL
router.post('/verify-email', authController.verifyEmail);

// AUTH_RESEND_VERIFICATION
router.post('/resend-verification', authController.resendVerificationEmail);

export default router;
