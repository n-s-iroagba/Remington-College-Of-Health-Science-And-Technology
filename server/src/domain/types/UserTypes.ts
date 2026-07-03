import { Roles } from '../enums/Roles';

export interface UserDTO {
  id: string;
  email: string;
  role: Roles;
  status?: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
