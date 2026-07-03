import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';

export class Venue extends Model {
  public id!: string;
  public name!: string;
  public capacity!: number;
  public available!: boolean;
  public location!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Venue.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    available: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Venue',
    tableName: 'venues',
    timestamps: true,
  }
);
