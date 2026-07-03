import { IUserRepository } from '../infrastructure/repositories/UserRepository';
import { IHashService } from '../infrastructure/services/HashService';
import { Roles } from '../domain/enums/Roles';
import { ErrorCodes } from '../domain/enums/ErrorCodes';
import { ErrorMessages } from '../domain/enums/ErrorMessages';
import { DomainError, ForbiddenError, NotFoundError } from '../domain/errors/AppError';
import { UserDTO } from '../domain/types/UserTypes';
import { User } from '../models/User';

export class UserManagementUseCase {
  constructor(
    private userRepository: IUserRepository,
    private hashService: IHashService
  ) {}

  private mapToDTO(user: User): UserDTO {
    return {
      id: user.id,
      email: user.email,
      role: user.role as Roles,
      status: user.isActive ? 'ACTIVE' : 'DISABLED',
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async createUser(data: any, adminRole: string): Promise<UserDTO> {
    if (adminRole !== Roles.SUPER_ADMIN && adminRole !== Roles.SYSTEM_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED_MANAGE_USERS);
    }

    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new DomainError(ErrorCodes.USER_EXISTS, ErrorMessages.USER_EXISTS);
    }

    const passwordHash = await this.hashService.hash(data.password);

    const user = await this.userRepository.create({
      email: data.email,
      passwordHash,
      role: data.role,
      isActive: true,
    });

    return this.mapToDTO(user);
  }

  async updateUserStatus(userId: string, isActive: boolean, adminRole: string): Promise<UserDTO> {
    if (adminRole !== Roles.SUPER_ADMIN && adminRole !== Roles.SYSTEM_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED_MANAGE_USERS);
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError(ErrorCodes.USER_NOT_FOUND, ErrorMessages.USER_NOT_FOUND);
    }

    if (user.role === Roles.SUPER_ADMIN && !isActive) {
      throw new ForbiddenError(ErrorCodes.CANNOT_DISABLE_SUPER_ADMIN, ErrorMessages.CANNOT_DISABLE_SUPER_ADMIN);
    }

    await this.userRepository.update(userId, { isActive });
    user.isActive = isActive;
    
    return this.mapToDTO(user);
  }

  async getAllUsers(adminRole: string): Promise<UserDTO[]> {
    if (adminRole !== Roles.SUPER_ADMIN && adminRole !== Roles.SYSTEM_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED_MANAGE_USERS);
    }
    const users = await this.userRepository.findAll();
    return users.map((user: User) => this.mapToDTO(user));
  }
}
