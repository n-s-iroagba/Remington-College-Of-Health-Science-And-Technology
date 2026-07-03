import { Request, Response, NextFunction } from 'express';
import { AppError } from '../domain/errors/AppError';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      error: {
        code: err.errorCode,
        message: err.message,
      },
    });
  }

  console.error('Unhandled Error:', err);

  return res.status(500).json({
    status: 'error',
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
  });
};
