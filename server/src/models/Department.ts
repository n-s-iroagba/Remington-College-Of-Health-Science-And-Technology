import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { Faculty } from './Faculty';

export class Department extends Model {
  public id!: string;
  public facultyId!: string;
  public name!: string;
  public code!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Department.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    facultyId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'faculties',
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
  },
  {
    sequelize,
    tableName: 'departments',
    timestamps: true,
  }
);

Faculty.hasMany(Department, { foreignKey: 'facultyId', as: 'departments' });
Department.belongsTo(Faculty, { foreignKey: 'facultyId', as: 'faculty' });
