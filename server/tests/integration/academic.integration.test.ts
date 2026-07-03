import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';
import { Roles } from '../../src/domain/enums/Roles';

jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'admin-123', role: Roles.SYSTEM_ADMIN };
    next();
  },
  requireRoles: (roles: string[]) => {
    return (req: any, res: any, next: any) => {
      next(); 
    };
  }
}));

describe('Academic Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/v1/academic/faculties', () => {
    it('should get faculties successfully', async () => {
      const mockResult = [{ id: 'fac-1', name: 'Science' }];
      jest.spyOn(container.academicUseCase, 'getFaculties').mockResolvedValue(mockResult as any);

      const response = await request(app).get('/api/v1/academic/faculties');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockResult);
      expect(container.academicUseCase.getFaculties).toHaveBeenCalled();
    });
  });

  describe('POST /api/v1/academic/faculties', () => {
    it('should create faculty successfully', async () => {
      const mockResult = { id: 'fac-1', name: 'Science', code: 'SCI' };
      jest.spyOn(container.academicUseCase, 'createFaculty').mockResolvedValue(mockResult as any);

      const response = await request(app)
        .post('/api/v1/academic/faculties')
        .send({ name: 'Science', code: 'SCI' });
      
      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(container.academicUseCase.createFaculty).toHaveBeenCalledWith({ name: 'Science', code: 'SCI' }, Roles.SYSTEM_ADMIN);
    });
  });
});
