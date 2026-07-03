import dotenv from 'dotenv';
import path from 'path';

// Load the single .env file
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') }); // Wait, it's at services/server/.env

// The path relative to src/infrastructure/config/envConfig.ts is ../../../.env
dotenv.config({ path: path.resolve(process.cwd(), '.env') }); // process.cwd() should be services/server

export const envConfig = {
  PORT: process.env.PORT || 4000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_NAME: process.env.DB_NAME || 'remington_admissions',
  JWT_SECRET: process.env.JWT_SECRET || 'remington_secret_key_2026',
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.ethereal.email',
  SMTP_PORT: Number(process.env.SMTP_PORT) || 587,
  SMTP_USER: process.env.SMTP_USER || 'ethereal_user',
  SMTP_PASS: process.env.SMTP_PASS || 'ethereal_pass',
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || 'demo',
  PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY || 'sk_test_mocked_key',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  NODE_ENV: process.env.NODE_ENV || 'development',
};
