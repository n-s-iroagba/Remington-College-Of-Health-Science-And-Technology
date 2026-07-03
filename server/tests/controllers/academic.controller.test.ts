import { Request, Response, NextFunction } from 'express';
import { AcademicController } from '../../../src/controllers/academic.controller';
import { AcademicUseCase } from '../../../src/usecases/AcademicUseCase';
import { Roles } from '../../../src/domain/enums/Roles';

jest.mock('../../../src/usecases/AcademicUseCase');

describe('AcademicController', () => {
  let academicController: AcademicController;
  let mockUseCase: jest.Mocked<AcademicUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new AcademicUseCase(
      {} as any
    ) as jest.Mocked<AcademicUseCase>;
    academicController = new AcademicController(mockUseCase);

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

  describe('academicGetFaculties', () => {
    it('should get faculties successfully', async () => {
      const mockResult = [{ id: 'fac-1', name: 'Science' }];
      mockUseCase.getFaculties.mockResolvedValue(mockResult as any);

      await academicController.academicGetFaculties(req as Request, res as Response, next);

      expect(mockUseCase.getFaculties).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      const error = new Error('Database Error');
      mockUseCase.getFaculties.mockRejectedValue(error);

      await academicController.academicGetFaculties(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('academicCreateFaculty', () => {
    it('should create faculty successfully', async () => {
      req.body = { name: 'Science', code: 'SCI' };
      const mockResult = { id: 'fac-1', name: 'Science', code: 'SCI' };
      mockUseCase.createFaculty.mockResolvedValue(mockResult as any);

      await academicController.academicCreateFaculty(req as Request, res as Response, next);

      expect(mockUseCase.createFaculty).toHaveBeenCalledWith(req.body, Roles.SYSTEM_ADMIN);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      const error = new Error('Validation Error');
      mockUseCase.createFaculty.mockRejectedValue(error);

      await academicController.academicCreateFaculty(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
