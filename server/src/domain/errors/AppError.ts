import { ErrorCodes } from '../enums/ErrorCodes';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;

  constructor(message: string, statusCode: number, errorCode: string) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string = 'Validation Error') {
    super(message, 422, 'VALIDATION_ERROR');
  }
}

export class NotFoundError extends AppError {
  constructor(errorCode: ErrorCodes, message: string = 'Not Found') {
    super(message, 404, errorCode);
  }
}

export class DomainError extends AppError {
  constructor(errorCode: ErrorCodes, message: string = 'Domain Rule Violation') {
    super(message, 422, errorCode);
  }
}

export class UnauthorizedError extends AppError {
  constructor(errorCode: ErrorCodes = ErrorCodes.UNAUTHORIZED, message: string = 'Unauthorized') {
    super(message, 401, errorCode);
  }
}

export class ForbiddenError extends AppError {
  constructor(errorCode: ErrorCodes = ErrorCodes.FORBIDDEN, message: string = 'Forbidden') {
    super(message, 403, errorCode);
  }
}

export class InternalError extends AppError {
  constructor(message: string = 'Internal Server Error') {
    super(message, 500, 'INTERNAL_SERVER_ERROR');
  }
}
