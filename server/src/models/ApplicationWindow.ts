import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';

export class ApplicationWindow extends Model {
  public id!: string;
  public title!: string;
  public startDate!: Date;
  public endDate!: Date;
  public isActive!: boolean;
  public session!: string;
  public academicYear!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ApplicationWindow.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    session: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'application_windows',
    timestamps: true,
  }
);
