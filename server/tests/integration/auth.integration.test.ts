import request from 'supertest';
import { app } from '../../src/app';
import { container } from '../../src/container';
import { Roles } from '../../src/domain/enums/Roles';

jest.mock('../../src/infrastructure/repositories/UserRepository');
jest.mock('../../src/infrastructure/services/EmailService');
jest.mock('../../src/infrastructure/services/HashService');
jest.mock('../../src/infrastructure/services/TokenService');

describe('Auth Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/v1/auth/register', () => {
    it('should return 201 on successful registration', async () => {
      // Mock the UseCase behavior by mocking the underlying services/repositories
      // Actually, since we are doing integration, it's easier to mock the UseCase response directly
      // if we just want to test the routing and error handling middleware integration.
      // Or we can mock the repository. Let's mock the UseCase to keep it simple.
      const mockResult = {
        token: 'mock-jwt-token',
        user: { id: 'user-1', email: 'test@example.com', role: Roles.APPLICANT, isActive: true }
      };
      
      jest.spyOn(container.authUseCase, 'register').mockResolvedValue(mockResult as any);

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          email: 'test@example.com',
          password: 'Password123!',
          firstName: 'John',
          lastName: 'Doe'
        });
      
      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data.token).toBe('mock-jwt-token');
      expect(container.authUseCase.register).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe'
      });
    });

    it('should return error on validation failure or usecase error', async () => {
      const error = Object.assign(new Error('Email already exists'), {
        statusCode: 409,
        errorCode: 'EMAIL_ALREADY_EXISTS'
      });
      jest.spyOn(container.authUseCase, 'register').mockRejectedValue(error);

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          email: 'existing@example.com',
          password: 'Password123!',
          firstName: 'John',
          lastName: 'Doe'
        });
      
      expect(response.status).toBe(409);
      expect(response.body.status).toBe('error');
      expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
    });
  });
});
