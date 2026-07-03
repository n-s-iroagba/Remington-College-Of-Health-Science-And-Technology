import { AuthController } from '../../src/controllers/auth.controller';
import { Request, Response } from 'express';

// Mocks for UseCase
const mockAuthUseCase = {
  login: jest.fn(),
  refreshToken: jest.fn(),
  forgotPassword: jest.fn(),
  resetPassword: jest.fn(),
  me: jest.fn()
};

const mockRequest = (body: any = {}, user: any = null) => {
  return {
    body,
    user
  } as Request;
};

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as Response;
};

describe('AuthController', () => {
  let authController: AuthController;

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    authController = new AuthController(mockAuthUseCase as any);
  });

  describe('authLogin', () => {
    it('should return 200 and success response on valid credentials', async () => {
      const mockResult = { token: 'mockToken', user: { id: '1', email: 'test@test.com' } };
      mockAuthUseCase.login.mockResolvedValue(mockResult);

      const req = mockRequest({ email: 'test@test.com', password: 'password123' });
      const res = mockResponse();

      await authController.authLogin(req, res);

      expect(mockAuthUseCase.login).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should return error status and message when use case throws', async () => {
      const error = new Error('Invalid credentials') as any;
      error.statusCode = 401;
      mockAuthUseCase.login.mockRejectedValue(error);

      const req = mockRequest({ email: 'test@test.com', password: 'wrongpassword' });
      const res = mockResponse();

      await authController.authLogin(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ status: 'error', message: 'Invalid credentials' });
    });
  });

  describe('authMe', () => {
    it('should return 200 and user profile data', async () => {
      const mockResult = { user: { id: '1' }, profile: { firstName: 'John' } };
      mockAuthUseCase.me.mockResolvedValue(mockResult);

      const req = mockRequest({}, { id: '1' });
      const res = mockResponse();

      await authController.authMe(req, res);

      expect(mockAuthUseCase.me).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });
  });
});
