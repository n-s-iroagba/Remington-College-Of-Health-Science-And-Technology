import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();
const { fileController } = container;

// FILES_GET_PRESET
router.post('/upload-preset', authenticateJWT, fileController.filesGetPreset);

export default router;
