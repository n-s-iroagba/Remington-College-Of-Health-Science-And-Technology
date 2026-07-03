import { UserDTO } from './UserTypes';

export interface LoginRequestDTO {
  email: string;
  password?: string;
}

export interface AuthResponseDTO {
  token: string;
  refreshToken?: string;
  user?: UserDTO;
  applicant?: any;
}

export interface ResetPasswordDTO {
  email: string;
}
