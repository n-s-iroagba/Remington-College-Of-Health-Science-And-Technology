import { Applicant } from '../../models/Applicant';

export interface IApplicantRepository {
  findByUserId(userId: string): Promise<Applicant | null>;
  create(data: Partial<Applicant>): Promise<Applicant>;
}

export class ApplicantRepository implements IApplicantRepository {
  async findByUserId(userId: string): Promise<Applicant | null> {
    return Applicant.findOne({ where: { userId } });
  }

  async create(data: Partial<Applicant>): Promise<Applicant> {
    return Applicant.create(data as any);
  }
}
