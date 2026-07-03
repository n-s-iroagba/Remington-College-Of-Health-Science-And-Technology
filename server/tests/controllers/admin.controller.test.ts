import { Request, Response, NextFunction } from 'express';
import { AdminController } from '../../../src/controllers/admin.controller';
import { UserManagementUseCase } from '../../../src/usecases/UserManagementUseCase';
import { Roles } from '../../../src/domain/enums/Roles';

jest.mock('../../../src/usecases/UserManagementUseCase');

describe('AdminController', () => {
  let adminController: AdminController;
  let mockUseCase: jest.Mocked<UserManagementUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new UserManagementUseCase(
      {} as any,
      {} as any
    ) as jest.Mocked<UserManagementUseCase>;
    adminController = new AdminController(mockUseCase);

    req = {
      user: { id: 'admin-123', role: Roles.SYSTEM_ADMIN },
      body: {},
      params: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();
  });

  describe('adminGetUsers', () => {
    it('should get all users successfully', async () => {
      const mockUsers = [{ id: 'user-1', email: 'test@example.com' }];
      mockUseCase.getAllUsers.mockResolvedValue(mockUsers as any);

      await adminController.adminGetUsers(req as Request, res as Response, next);

      expect(mockUseCase.getAllUsers).toHaveBeenCalledWith(Roles.SYSTEM_ADMIN);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockUsers });
    });

    it('should call next on error', async () => {
      const error = new Error('Database Error');
      mockUseCase.getAllUsers.mockRejectedValue(error);

      await adminController.adminGetUsers(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('adminUpdateUserStatus', () => {
    it('should update user status to active', async () => {
      req.params = { id: 'user-1' };
      req.body = { status: 'ACTIVE' };
      const mockResult = { id: 'user-1', isActive: true };
      mockUseCase.updateUserStatus.mockResolvedValue(mockResult as any);

      await adminController.adminUpdateUserStatus(req as Request, res as Response, next);

      expect(mockUseCase.updateUserStatus).toHaveBeenCalledWith('user-1', true, Roles.SYSTEM_ADMIN);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should update user status to disabled', async () => {
      req.params = { id: 'user-1' };
      req.body = { isActive: false };
      const mockResult = { id: 'user-1', isActive: false };
      mockUseCase.updateUserStatus.mockResolvedValue(mockResult as any);

      await adminController.adminUpdateUserStatus(req as Request, res as Response, next);

      expect(mockUseCase.updateUserStatus).toHaveBeenCalledWith('user-1', false, Roles.SYSTEM_ADMIN);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      req.params = { id: 'user-1' };
      req.body = { isActive: false };
      const error = new Error('Not found');
      mockUseCase.updateUserStatus.mockRejectedValue(error);

      await adminController.adminUpdateUserStatus(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
