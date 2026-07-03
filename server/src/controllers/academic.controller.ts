import { Request, Response, NextFunction } from 'express';
import { AcademicUseCase } from '../usecases/AcademicUseCase';

export class AcademicController {
  constructor(private academicUseCase: AcademicUseCase) {}

  academicGetFaculties = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.academicUseCase.getFaculties();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicCreateFaculty = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.academicUseCase.createFaculty(req.body, user.role);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicGetDepartments = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.academicUseCase.getDepartments();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicCreateDepartment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.academicUseCase.createDepartment(req.body, user.role);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicGetPrograms = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.academicUseCase.getPrograms();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicCreateProgram = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.academicUseCase.createProgram(req.body, user.role);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicGetWindows = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.academicUseCase.getWindows();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  academicCreateWindow = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.academicUseCase.createApplicationWindow(req.body, user.role);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
