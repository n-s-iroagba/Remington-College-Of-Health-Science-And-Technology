import crypto from 'crypto';
import { IUserRepository } from '../infrastructure/repositories/UserRepository';
import { IApplicantRepository } from '../infrastructure/repositories/ApplicantRepository';
import { EmailService } from '../infrastructure/services/EmailService';
import { ITokenService } from '../infrastructure/services/TokenService';
import { IHashService } from '../infrastructure/services/HashService';
import { User } from '../models/User';
import { Roles } from '../domain/enums/Roles';
import { ErrorCodes } from '../domain/enums/ErrorCodes';
import { SystemMessages } from '../domain/enums/SystemMessages';
import { ErrorMessages } from '../domain/enums/ErrorMessages';
import { DomainError, UnauthorizedError, NotFoundError } from '../domain/errors/AppError';
import { AuthResponseDTO } from '../domain/types/AuthTypes';
import { UserDTO } from '../domain/types/UserTypes';


// JWT_SECRET moved to TokenService

export class AuthUseCase {
  constructor(
    private userRepository: IUserRepository,
    private applicantRepository: IApplicantRepository,
    private emailService: EmailService,
    private tokenService: ITokenService,
    private hashService: IHashService
  ) { }

  private mapToUserDTO(user: User): UserDTO {
    return {
      id: user.id,
      email: user.email,
      role: user.role as Roles,
      isActive: user.isActive,
      isEmailVerified: user.isEmailVerified,
    };
  }

  async register(data: any): Promise<AuthResponseDTO> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new DomainError(ErrorCodes.USER_EXISTS, ErrorMessages.USER_EXISTS);
    }

    const passwordHash = await this.hashService.hash(data.password);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 3600000); // 24 hours

    const user = await this.userRepository.create({
      email: data.email,
      passwordHash,
      role: Roles.APPLICANT,
      isEmailVerified: false,
      verificationToken,
      verificationExpires,
    });

    const applicant = await this.applicantRepository.create({
      userId: user.id,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
    });

    const token = this.tokenService.generateToken({ id: user.id, role: user.role }, '1d');
    const refreshToken = this.tokenService.generateToken({ id: user.id }, '7d');

    try {
      await this.emailService.sendVerificationEmail(user.email, verificationToken);
    } catch (error) {
      console.error('Failed to send verification email during registration:', error);
    }

    return { token, refreshToken, user: this.mapToUserDTO(user), applicant };
  }

  async login(data: any): Promise<AuthResponseDTO> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedError(ErrorCodes.INVALID_CREDENTIALS, ErrorMessages.INVALID_CREDENTIALS);
    }

    const isMatch = await this.hashService.compare(data.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedError(ErrorCodes.INVALID_CREDENTIALS, ErrorMessages.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      throw new UnauthorizedError(ErrorCodes.ACCOUNT_DISABLED, ErrorMessages.ACCOUNT_DISABLED);
    }

    const token = this.tokenService.generateToken({ id: user.id, role: user.role }, '1d');
    const refreshToken = this.tokenService.generateToken({ id: user.id }, '7d');

    return { token, refreshToken, user: this.mapToUserDTO(user) };
  }

  async me(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError(ErrorCodes.USER_NOT_FOUND, ErrorMessages.USER_NOT_FOUND);
    }

    let profile = null;
    if (user.role === Roles.APPLICANT) {
      profile = await this.applicantRepository.findByUserId(userId);
    }

    return { user: this.mapToUserDTO(user), profile };
  }

  async forgotPassword(email: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      return { message: SystemMessages.PASSWORD_RESET_SENT };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour

    await this.userRepository.update(user.id, {
      resetPasswordToken: resetToken,
      resetPasswordExpires
    });

    try {
      await this.emailService.sendPasswordResetEmail(user.email, resetToken);
    } catch (error) {
      console.error('Email send failed:', error);
    }

    return { message: SystemMessages.PASSWORD_RESET_SENT };
  }

  async resetPassword(token: string, newPassword: string) {
    const user = await this.userRepository.findByResetToken(token);

    if (!user || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      throw new UnauthorizedError(ErrorCodes.INVALID_OR_EXPIRED_TOKEN, ErrorMessages.INVALID_OR_EXPIRED_TOKEN);
    }

    const passwordHash = await this.hashService.hash(newPassword);

    await this.userRepository.update(user.id, {
      passwordHash,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    });

    return { message: SystemMessages.PASSWORD_RESET_SUCCESS };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded: any = this.tokenService.verifyToken(refreshToken);
      const user = await this.userRepository.findById(decoded.id);

      if (!user || !user.isActive) {
        throw new UnauthorizedError(ErrorCodes.INVALID_TOKEN, ErrorMessages.INVALID_TOKEN);
      }

      const token = this.tokenService.generateToken({ id: user.id, role: user.role }, '1d');
      return { token };
    } catch (err) {
      throw new UnauthorizedError(ErrorCodes.INVALID_TOKEN, ErrorMessages.INVALID_TOKEN);
    }
  }

  async verifyEmail(token: string) {
    const user = await this.userRepository.findByVerificationToken(token);

    if (!user || !user.verificationExpires || user.verificationExpires < new Date()) {
      throw new UnauthorizedError(ErrorCodes.INVALID_OR_EXPIRED_TOKEN, 'The verification link is invalid or has expired.');
    }

    await this.userRepository.update(user.id, {
      isEmailVerified: true,
      verificationToken: null,
      verificationExpires: null,
    });

    return { message: 'Email verified successfully.' };
  }

  async resendVerificationEmail(email: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      return { message: 'If that email exists, a verification link has been sent.' };
    }

    if (user.isEmailVerified) {
      return { message: 'Email is already verified.' };
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 3600000); // 24 hours

    await this.userRepository.update(user.id, {
      verificationToken,
      verificationExpires,
    });

    try {
      await this.emailService.sendVerificationEmail(user.email, verificationToken);
    } catch (error) {
      console.error('Failed to resend verification email:', error);
    }

    return { message: 'If that email exists, a verification link has been sent.' };
  }
}
