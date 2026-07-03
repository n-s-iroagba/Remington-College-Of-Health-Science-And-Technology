import { Request, Response, NextFunction } from 'express';
import { FileUseCase } from '../usecases/FileUseCase';

export class FileController {
  constructor(private fileUseCase: FileUseCase) {}

  filesGetPreset = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.fileUseCase.getUploadPreset();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
