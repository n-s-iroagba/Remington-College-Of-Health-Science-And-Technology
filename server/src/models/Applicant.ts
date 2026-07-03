import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { User } from './User';

export class Applicant extends Model {
  public id!: string;
  public userId!: string;
  public firstName!: string;
  public lastName!: string;
  public phone!: string;
  public dateOfBirth!: Date;
  public gender!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Applicant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    gender: {
      type: DataTypes.ENUM('MALE', 'FEMALE', 'OTHER'),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'applicants',
    timestamps: true,
  }
);

User.hasOne(Applicant, { foreignKey: 'userId', as: 'applicantProfile' });
Applicant.belongsTo(User, { foreignKey: 'userId', as: 'user' });
