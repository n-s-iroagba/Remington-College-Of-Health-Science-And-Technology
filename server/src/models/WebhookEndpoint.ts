import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import crypto from 'crypto';

export class WebhookEndpoint extends Model {
  public id!: string;
  public url!: string;
  public event!: string;
  public isActive!: boolean;
  public secret!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

WebhookEndpoint.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    event: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    secret: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: () => crypto.randomBytes(16).toString('hex'),
    },
  },
  {
    sequelize,
    modelName: 'WebhookEndpoint',
    tableName: 'webhook_endpoints',
    timestamps: true,
  }
);
