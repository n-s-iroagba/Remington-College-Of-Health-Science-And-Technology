import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { Department } from './Department';

export class Program extends Model {
  public id!: string;
  public departmentId!: string;
  public name!: string;
  public code!: string;
  public degreeType!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Program.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    departmentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'departments',
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    degreeType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'programs',
    timestamps: true,
  }
);

Department.hasMany(Program, { foreignKey: 'departmentId', as: 'programs' });
Program.belongsTo(Department, { foreignKey: 'departmentId', as: 'department' });
