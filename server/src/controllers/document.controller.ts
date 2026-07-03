import { Request, Response, NextFunction } from 'express';
import { DocumentUseCase } from '../usecases/DocumentUseCase';

export class DocumentController {
  constructor(private documentUseCase: DocumentUseCase) {}

  docGetExamSlip = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.documentUseCase.getExamSlip(id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  docGetAdmissionLetter = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.documentUseCase.getAdmissionLetter(id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  docGetReceipt = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.documentUseCase.getReceipt(id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
