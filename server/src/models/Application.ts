import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../infrastructure/config/database';
import { Applicant } from './Applicant';
import { Program } from './Program';
import { ApplicationWindow } from './ApplicationWindow';

export class Application extends Model {
  public id!: string;
  public applicantId!: string;
  public programId!: string;
  public applicationWindowId!: string;
  public status!: string;
  public score!: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Application.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'applicants',
        key: 'id',
      },
    },
    programId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'programs',
        key: 'id',
      },
    },
    applicationWindowId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'application_windows',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM(
        'DRAFT',
        'SUBMITTED',
        'SCORED',
        'RECOMMENDED',
        'ADMITTED',
        'REJECTED'
      ),
      defaultValue: 'DRAFT',
    },
    score: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'applications',
    timestamps: true,
  }
);

Applicant.hasMany(Application, { foreignKey: 'applicantId', as: 'applications' });
Application.belongsTo(Applicant, { foreignKey: 'applicantId', as: 'applicant' });

Program.hasMany(Application, { foreignKey: 'programId', as: 'applications' });
Application.belongsTo(Program, { foreignKey: 'programId', as: 'program' });

ApplicationWindow.hasMany(Application, { foreignKey: 'applicationWindowId', as: 'applications' });
Application.belongsTo(ApplicationWindow, { foreignKey: 'applicationWindowId', as: 'applicationWindow' });
