import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';

jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'user-123', role: 'Applicant' };
    next();
  }
}));

describe('File Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/v1/files/upload-preset', () => {
    it('should return upload preset successfully', async () => {
      const mockResult = { preset: 'upload_preset_123' };
      jest.spyOn(container.fileUseCase, 'getUploadPreset').mockResolvedValue(mockResult as any);

      const response = await request(app).post('/api/v1/files/upload-preset');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.fileUseCase.getUploadPreset).toHaveBeenCalled();
    });
  });
});
