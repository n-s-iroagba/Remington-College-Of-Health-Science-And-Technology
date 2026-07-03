import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { Program } from './Program';

export class ProgramRequirement extends Model {
  public id!: string;
  public programId!: string;
  public mandatorySubjects!: string[];
  public minScore!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProgramRequirement.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    programId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'programs',
        key: 'id',
      },
    },
    mandatorySubjects: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    minScore: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'program_requirements',
    timestamps: true,
  }
);

Program.hasMany(ProgramRequirement, { foreignKey: 'programId', as: 'requirements' });
ProgramRequirement.belongsTo(Program, { foreignKey: 'programId', as: 'program' });
