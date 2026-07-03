import { Request, Response, NextFunction } from 'express';
import { DocumentController } from '../../../src/controllers/document.controller';
import { DocumentUseCase } from '../../../src/usecases/DocumentUseCase';

jest.mock('../../../src/usecases/DocumentUseCase');

describe('DocumentController', () => {
  let documentController: DocumentController;
  let mockUseCase: jest.Mocked<DocumentUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockUseCase = new DocumentUseCase(
      {} as any
    ) as jest.Mocked<DocumentUseCase>;
    documentController = new DocumentController(mockUseCase);

    req = {
      params: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();
  });

  describe('docGetExamSlip', () => {
    it('should get exam slip successfully', async () => {
      req.params = { id: 'app-1' };
      const mockResult = { url: 'https://example.com/exam-slip.pdf' };
      mockUseCase.getExamSlip.mockResolvedValue(mockResult as any);

      await documentController.docGetExamSlip(req as Request, res as Response, next);

      expect(mockUseCase.getExamSlip).toHaveBeenCalledWith('app-1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      req.params = { id: 'app-1' };
      const error = new Error('Database Error');
      mockUseCase.getExamSlip.mockRejectedValue(error);

      await documentController.docGetExamSlip(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('docGetAdmissionLetter', () => {
    it('should get admission letter successfully', async () => {
      req.params = { id: 'app-1' };
      const mockResult = { url: 'https://example.com/admission-letter.pdf' };
      mockUseCase.getAdmissionLetter.mockResolvedValue(mockResult as any);

      await documentController.docGetAdmissionLetter(req as Request, res as Response, next);

      expect(mockUseCase.getAdmissionLetter).toHaveBeenCalledWith('app-1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      req.params = { id: 'app-1' };
      const error = new Error('Not found');
      mockUseCase.getAdmissionLetter.mockRejectedValue(error);

      await documentController.docGetAdmissionLetter(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('docGetReceipt', () => {
    it('should get receipt successfully', async () => {
      req.params = { id: 'payment-1' };
      const mockResult = { url: 'https://example.com/receipt.pdf' };
      mockUseCase.getReceipt.mockResolvedValue(mockResult as any);

      await documentController.docGetReceipt(req as Request, res as Response, next);

      expect(mockUseCase.getReceipt).toHaveBeenCalledWith('payment-1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: 'success', data: mockResult });
    });

    it('should call next on error', async () => {
      req.params = { id: 'payment-1' };
      const error = new Error('Not found');
      mockUseCase.getReceipt.mockRejectedValue(error);

      await documentController.docGetReceipt(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
