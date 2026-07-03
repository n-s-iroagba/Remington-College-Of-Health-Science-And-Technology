import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';

jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'applicant-123', role: 'Applicant' };
    next();
  }
}));

describe('Document Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/v1/applications/:id/exam-slip', () => {
    it('should get exam slip successfully', async () => {
      const mockResult = { url: 'https://example.com/exam-slip.pdf' };
      jest.spyOn(container.documentUseCase, 'getExamSlip').mockResolvedValue(mockResult as any);

      const response = await request(app).get('/api/v1/applications/app-1/exam-slip');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.documentUseCase.getExamSlip).toHaveBeenCalledWith('app-1');
    });
  });

  describe('GET /api/v1/applications/:id/admission-letter', () => {
    it('should get admission letter successfully', async () => {
      const mockResult = { url: 'https://example.com/admission-letter.pdf' };
      jest.spyOn(container.documentUseCase, 'getAdmissionLetter').mockResolvedValue(mockResult as any);

      const response = await request(app).get('/api/v1/applications/app-1/admission-letter');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.documentUseCase.getAdmissionLetter).toHaveBeenCalledWith('app-1');
    });
  });

  describe('GET /api/v1/payments/:id/receipt', () => {
    it('should get receipt successfully', async () => {
      const mockResult = { url: 'https://example.com/receipt.pdf' };
      jest.spyOn(container.documentUseCase, 'getReceipt').mockResolvedValue(mockResult as any);

      const response = await request(app).get('/api/v1/payments/payment-1/receipt');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.documentUseCase.getReceipt).toHaveBeenCalledWith('payment-1');
    });
  });
});
