import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';

export class User extends Model {
  public id!: string;
  public email!: string;
  public passwordHash!: string;
  public role!: string;
  public isActive!: boolean;
  public isEmailVerified!: boolean;
  public verificationToken!: string | null;
  public verificationExpires!: Date | null;
  public resetPasswordToken!: string | null;
  public resetPasswordExpires!: Date | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM(
        'APPLICANT',
        'ADMISSION_OFFICER',
        'HEAD_OF_ADMISSIONS',
        'ICT_OFFICER',
        'HEAD_OF_ICT',
        'BOARD_CHAIRMAN',
        'SYSTEM_ADMIN'
      ),
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    verificationToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    verificationExpires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resetPasswordExpires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
  }
);
