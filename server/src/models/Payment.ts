import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { Application } from './Application';

export class Payment extends Model {
  public id!: string;
  public applicationId!: string;
  public amount!: number;
  public status!: string;
  public reference!: string;
  public purpose!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Payment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    applicationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'applications',
        key: 'id',
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'SUCCESS', 'FAILED'),
      defaultValue: 'PENDING',
    },
    reference: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    purpose: {
      type: DataTypes.ENUM('APPLICATION_FEE', 'ACCEPTANCE_FEE'),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'payments',
    timestamps: true,
  }
);

Application.hasMany(Payment, { foreignKey: 'applicationId', as: 'payments' });
Payment.belongsTo(Application, { foreignKey: 'applicationId', as: 'application' });
