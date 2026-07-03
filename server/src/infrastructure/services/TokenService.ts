import jwt from 'jsonwebtoken';
import { envConfig } from '../config/envConfig';

export interface ITokenService {
  generateToken(payload: object, expiresIn: string | number): string;
  verifyToken(token: string): object | string;
}

export class TokenService implements ITokenService {
  private readonly secret = envConfig.JWT_SECRET;

  generateToken(payload: object, expiresIn: string | number): string {
    return jwt.sign(payload, this.secret, { expiresIn });
  }

  verifyToken(token: string): object | string {
    return jwt.verify(token, this.secret);
  }
}
