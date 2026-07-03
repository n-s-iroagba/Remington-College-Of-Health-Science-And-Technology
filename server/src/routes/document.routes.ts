import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();
const { documentController } = container;

// DOC_GET_EXAM_SLIP
router.get('/applications/:id/exam-slip', authenticateJWT, documentController.docGetExamSlip);

// DOC_GET_ADMISSION_LETTER
router.get('/applications/:id/admission-letter', authenticateJWT, documentController.docGetAdmissionLetter);

// DOC_GET_RECEIPT
router.get('/payments/:id/receipt', authenticateJWT, documentController.docGetReceipt);

export default router;
