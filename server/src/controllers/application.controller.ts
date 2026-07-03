import { Request, Response, NextFunction } from 'express';
import { ApplicationUseCase } from '../usecases/ApplicationUseCase';

export class ApplicationController {
  constructor(private applicationUseCase: ApplicationUseCase) {}

  appListAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.applicationUseCase.getAllApplications();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appInitialize = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { programId } = req.body;
      const result = await this.applicationUseCase.createApplication(user.id, programId);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appListMy = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.applicationUseCase.getMyApplications(user.id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appGetDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.applicationUseCase.getApplicationDetails(id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appSubmitBiodata = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.applicationUseCase.submitBiodata(id, req.body);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appSubmitSsc = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.applicationUseCase.submitSsc(id, req.body);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appSubmitProgramQual = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await this.applicationUseCase.submitProgramQual(id, req.body);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appFinalizeSubmission = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      const result = await this.applicationUseCase.submitApplication(user.id, id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appAssignExamCentre = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { examCentreId } = req.body;
      const result = await this.applicationUseCase.assignExamCentre(id, examCentreId);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appMakerEnterScore = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      const { score } = req.body;
      const result = await this.applicationUseCase.enterScore(user.id, id, score);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appCheckerPublishScores = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.applicationUseCase.publishScores();
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appMakerRecommend = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      const result = await this.applicationUseCase.recommend(user.id, id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appCheckerApprove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      const result = await this.applicationUseCase.approve(user.id, id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  appCheckerReject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      const result = await this.applicationUseCase.reject(user.id, id);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
