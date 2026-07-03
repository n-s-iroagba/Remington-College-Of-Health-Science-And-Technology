import { Application } from '../../models/Application';

export interface IApplicationRepository {
  findByApplicantIdAndProgramId(applicantId: string, programId: string): Promise<Application | null>;
  findByIdAndApplicantId(id: string, applicantId: string): Promise<Application | null>;
  findAllByApplicantId(applicantId: string): Promise<Application[]>;
  findAll(): Promise<Application[]>;
  findById(id: string): Promise<Application | null>;
  create(data: Partial<Application>): Promise<Application>;
  update(id: string, data: Partial<Application>): Promise<[number, Application[]]>;
}

export class ApplicationRepository implements IApplicationRepository {
  async findByApplicantIdAndProgramId(applicantId: string, programId: string): Promise<Application | null> {
    return Application.findOne({ where: { applicantId, programId } });
  }

  async findByIdAndApplicantId(id: string, applicantId: string): Promise<Application | null> {
    return Application.findOne({ where: { id, applicantId } });
  }

  async findAllByApplicantId(applicantId: string): Promise<Application[]> {
    return Application.findAll({ where: { applicantId } });
  }

  async findAll(): Promise<Application[]> {
    return Application.findAll();
  }

  async findById(id: string): Promise<Application | null> {
    return Application.findByPk(id);
  }

  async create(data: Partial<Application>): Promise<Application> {
    return Application.create(data as any);
  }

  async update(id: string, data: Partial<Application>): Promise<[number, Application[]]> {
    return Application.update(data as any, { where: { id }, returning: true });
  }
}
