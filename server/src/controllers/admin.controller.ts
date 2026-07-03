import { Request, Response, NextFunction } from 'express';
import { UserManagementUseCase } from '../usecases/UserManagementUseCase';

export class AdminController {
  constructor(private userManagementUseCase: UserManagementUseCase) {}

  adminGetUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await (this.userManagementUseCase as any).getAllUsers(user.role);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  adminCreateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const result = await this.userManagementUseCase.createUser(req.body, user.role);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };

  adminUpdateUserStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: any = req.user;
      const { id } = req.params;
      
      let isActive = false;
      if (req.body.isActive !== undefined) {
        isActive = req.body.isActive === true || req.body.isActive === 'true';
      } else if (req.body.status) {
        isActive = req.body.status === 'ACTIVE';
      }

      const result = await this.userManagementUseCase.updateUserStatus(id, isActive, user.role);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  };
}
