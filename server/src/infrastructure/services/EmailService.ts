import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { envConfig } from '../config/envConfig';

dotenv.config();

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: envConfig.SMTP_HOST,
      port: envConfig.SMTP_PORT,
      auth: {
        user: envConfig.SMTP_USER,
        pass: envConfig.SMTP_PASS,
      },
    });
  }

  async sendPasswordResetEmail(to: string, token: string): Promise<void> {
    const resetLink = `${envConfig.FRONTEND_URL}/reset-password?token=${token}`;
    
    await this.transporter.sendMail({
      from: '"Remington Admissions" <noreply@remington.edu>',
      to,
      subject: 'Password Reset Request',
      text: `You requested a password reset. Click this link to reset: ${resetLink}`,
      html: `<p>You requested a password reset.</p><p>Click <a href="${resetLink}">here</a> to reset your password.</p>`,
    });
  }

  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const verifyLink = `${envConfig.FRONTEND_URL}/verify-email?token=${token}`;
    
    await this.transporter.sendMail({
      from: '"Remington Admissions" <noreply@remington.edu>',
      to,
      subject: 'Verify your Email Address',
      text: `Welcome to Remington Admissions! Please verify your email address by clicking this link: ${verifyLink}`,
      html: `<p>Welcome to Remington Admissions!</p><p>Please <a href="${verifyLink}">click here</a> to verify your email address.</p>`,
    });
  }
}
