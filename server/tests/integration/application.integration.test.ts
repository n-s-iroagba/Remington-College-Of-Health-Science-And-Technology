import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';
import { Roles } from '../../src/domain/enums/Roles';

jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'applicant-123', role: Roles.APPLICANT };
    next();
  },
  requireRoles: (roles: string[]) => {
    return (req: any, res: any, next: any) => {
      next(); 
    };
  }
}));

describe('Application Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/v1/applications', () => {
    it('should initialize application successfully', async () => {
      const mockResult = { id: 'app-1', status: 'DRAFT' };
      jest.spyOn(container.applicationUseCase, 'initialize').mockResolvedValue(mockResult as any);

      const response = await request(app)
        .post('/api/v1/applications')
        .send();
      
      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.applicationUseCase.initialize).toHaveBeenCalledWith('applicant-123');
    });
  });

  describe('PUT /api/v1/applications/:id/bio-data', () => {
    it('should submit biodata successfully', async () => {
      const mockResult = { id: 'app-1', status: 'DRAFT' };
      jest.spyOn(container.applicationUseCase, 'submitBiodata').mockResolvedValue(mockResult as any);

      const response = await request(app)
        .put('/api/v1/applications/app-1/bio-data')
        .send({ firstName: 'John' });
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(container.applicationUseCase.submitBiodata).toHaveBeenCalledWith('applicant-123', 'app-1', { firstName: 'John' });
    });
  });
});
