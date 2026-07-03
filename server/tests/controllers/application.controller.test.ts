import { Request, Response, NextFunction } from 'express';
import { ApplicationController } from '../../../src/controllers/application.controller';
import { ApplicationUseCase } from '../../../src/usecases/ApplicationUseCase';

jest.mock('../../../src/usecases/ApplicationUseCase');

describe('ApplicationController', () => {
  let applicationController: ApplicationController;
  let mockUseCase: jest.Mocked<ApplicationUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new ApplicationUseCase(
      {} as any,
      {} as any,
      {} as any,
      {} as any
    ) as jest.Mocked<ApplicationUseCase>;
    applicationController = new ApplicationController(mockUseCase);

    req = {
      user: { id: 'user-123', role: 'Applicant' },
      body: {},
      params: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();
  });

  describe('appInitialize', () => {
    it('should initialize application successfully', async () => {
      const mockResult = { id: 'app-1', status: 'DRAFT' };
      mockUseCase.initialize.mockResolvedValue(mockResult as any);

      await applicationController.appInitialize(req as Request, res as Response, next);

      expect(mockUseCase.initialize).toHaveBeenCalledWith('user-123');
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      const error = new Error('Database Error');
      mockUseCase.initialize.mockRejectedValue(error);

      await applicationController.appInitialize(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('appMakerEnterScore', () => {
    it('should enter score successfully', async () => {
      req.params = { id: 'app-1' };
      req.body = { score: 75 };
      req.user = { id: 'maker-123', role: 'Admission Officer' };
      const mockResult = { id: 'app-1', score: 75, status: 'SCORED' };
      mockUseCase.enterScore.mockResolvedValue(mockResult as any);

      await applicationController.appMakerEnterScore(req as Request, res as Response, next);

      expect(mockUseCase.enterScore).toHaveBeenCalledWith('maker-123', 'app-1', 75);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      req.params = { id: 'app-1' };
      req.body = { score: 75 };
      const error = new Error('Not found');
      mockUseCase.enterScore.mockRejectedValue(error);

      await applicationController.appMakerEnterScore(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
