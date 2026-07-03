import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';
import { Roles } from '../../src/domain/enums/Roles';

// Mock the authentication middleware to always let the request through as a SYSTEM_ADMIN
jest.mock('../../src/middlewares/auth', () => ({
  authenticateJWT: (req: any, res: any, next: any) => {
    req.user = { id: 'admin-123', role: Roles.SYSTEM_ADMIN };
    next();
  },
  requireRoles: (roles: string[]) => {
    return (req: any, res: any, next: any) => {
      next(); // let it pass since we hardcoded the user role above
    };
  }
}));

describe('Admin Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/v1/admin/users', () => {
    it('should return 200 and list of users', async () => {
      const mockUsers = [
        { id: 'user-1', email: 'test@example.com', role: Roles.APPLICANT, isActive: true }
      ];
      
      jest.spyOn(container.userManagementUseCase, 'getAllUsers').mockResolvedValue(mockUsers as any);

      const response = await request(app).get('/api/v1/admin/users');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual(mockUsers);
      expect(container.userManagementUseCase.getAllUsers).toHaveBeenCalledWith(Roles.SYSTEM_ADMIN);
    });
  });
});
