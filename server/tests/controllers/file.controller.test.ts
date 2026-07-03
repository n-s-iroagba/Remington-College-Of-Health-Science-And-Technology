import { Request, Response, NextFunction } from 'express';
import { FileController } from '../../../src/controllers/file.controller';
import { FileUseCase } from '../../../src/usecases/FileUseCase';

jest.mock('../../../src/usecases/FileUseCase');

describe('FileController', () => {
  let fileController: FileController;
  let mockUseCase: jest.Mocked<FileUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new FileUseCase() as jest.Mocked<FileUseCase>;
    fileController = new FileController(mockUseCase);

    req = {};

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();
  });

  describe('filesGetPreset', () => {
    it('should get upload preset successfully', async () => {
      const mockResult = { preset: 'upload_preset_123' };
      mockUseCase.getUploadPreset.mockResolvedValue(mockResult as any);

      await fileController.filesGetPreset(req as Request, res as Response, next);

      expect(mockUseCase.getUploadPreset).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      const error = new Error('Service Error');
      mockUseCase.getUploadPreset.mockRejectedValue(error);

      await fileController.filesGetPreset(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
