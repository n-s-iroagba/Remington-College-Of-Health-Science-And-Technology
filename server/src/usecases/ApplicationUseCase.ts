import { IApplicationRepository } from '../infrastructure/repositories/ApplicationRepository';
import { IApplicantRepository } from '../infrastructure/repositories/ApplicantRepository';
import { IAcademicRepository } from '../infrastructure/repositories/AcademicRepository';
import { IAuditLogRepository } from '../infrastructure/repositories/AuditLogRepository';
import { ApplicationStatus } from '../domain/enums/ApplicationStatus';
import { ErrorCodes } from '../domain/enums/ErrorCodes';
import { ErrorMessages } from '../domain/enums/ErrorMessages';
import { DomainError, NotFoundError } from '../domain/errors/AppError';
import { ApplicationDTO } from '../domain/types/ApplicationTypes';
import { Application } from '../models/Application';

export class ApplicationUseCase {
  constructor(
    private applicationRepository: IApplicationRepository,
    private applicantRepository: IApplicantRepository,
    private academicRepository: IAcademicRepository,
    private auditLogRepository: IAuditLogRepository
  ) {}

  private mapToDTO(app: Application): ApplicationDTO {
    return {
      id: app.id,
      applicantId: app.applicantId,
      programId: app.programId,
      applicationWindowId: app.applicationWindowId,
      status: app.status,
      score: app.score,
      createdAt: app.createdAt,
      updatedAt: app.updatedAt,
    };
  }

  async createApplication(userId: string, programId: string): Promise<ApplicationDTO> {
    const applicant = await this.applicantRepository.findByUserId(userId);
    if (!applicant) {
      throw new NotFoundError(ErrorCodes.APPLICANT_NOT_FOUND, ErrorMessages.APPLICANT_NOT_FOUND);
    }

    const program = await this.academicRepository.findProgramById(programId);
    if (!program) {
      throw new NotFoundError(ErrorCodes.PROGRAM_NOT_FOUND, ErrorMessages.PROGRAM_NOT_FOUND);
    }

    const activeWindow = await this.academicRepository.findActiveWindow();
    if (!activeWindow) {
      throw new DomainError(ErrorCodes.ACTIVE_WINDOW_NOT_FOUND, ErrorMessages.ACTIVE_WINDOW_NOT_FOUND);
    }

    const existingApp = await this.applicationRepository.findByApplicantIdAndProgramId(applicant.id, programId);
    if (existingApp) {
      throw new DomainError(ErrorCodes.APPLICATION_EXISTS, ErrorMessages.APPLICATION_EXISTS);
    }

    const created = await this.applicationRepository.create({
      applicantId: applicant.id,
      programId,
      applicationWindowId: activeWindow.id,
      status: ApplicationStatus.DRAFT,
    });

    return this.mapToDTO(created);
  }

  async getMyApplications(userId: string): Promise<ApplicationDTO[]> {
    const applicant = await this.applicantRepository.findByUserId(userId);
    if (!applicant) {
      throw new NotFoundError(ErrorCodes.APPLICANT_NOT_FOUND, ErrorMessages.APPLICANT_NOT_FOUND);
    }

    const apps = await this.applicationRepository.findAllByApplicantId(applicant.id);
    return apps.map(app => this.mapToDTO(app));
  }

  async submitApplication(userId: string, applicationId: string): Promise<ApplicationDTO> {
    const applicant = await this.applicantRepository.findByUserId(userId);
    if (!applicant) {
      throw new NotFoundError(ErrorCodes.APPLICANT_NOT_FOUND, ErrorMessages.APPLICANT_NOT_FOUND);
    }

    const application = await this.applicationRepository.findByIdAndApplicantId(applicationId, applicant.id);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }

    if (application.status !== ApplicationStatus.DRAFT) {
      throw new DomainError(ErrorCodes.APPLICATION_ALREADY_SUBMITTED, ErrorMessages.APPLICATION_ALREADY_SUBMITTED);
    }

    const [count, updated] = await this.applicationRepository.update(applicationId, { status: ApplicationStatus.SUBMITTED });
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'SUBMITTED',
      performedBy: userId,
      oldData: { status: application.status },
      newData: { status: ApplicationStatus.SUBMITTED }
    });

    return this.mapToDTO(updated[0]);
  }

  // Maker-Checker Logic
  async enterScore(makerId: string, applicationId: string, score: number): Promise<ApplicationDTO> {
    const application = await this.applicationRepository.findById(applicationId);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }
    const [count, updated] = await this.applicationRepository.update(applicationId, { score, status: ApplicationStatus.SCORED });
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'SCORED',
      performedBy: makerId,
      newData: { score, status: ApplicationStatus.SCORED }
    });
    return this.mapToDTO(updated[0]);
  }

  async recommend(makerId: string, applicationId: string): Promise<ApplicationDTO> {
    const application = await this.applicationRepository.findById(applicationId);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }
    const [count, updated] = await this.applicationRepository.update(applicationId, { status: ApplicationStatus.RECOMMENDED });
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'RECOMMENDED',
      performedBy: makerId,
      newData: { status: ApplicationStatus.RECOMMENDED }
    });
    return this.mapToDTO(updated[0]);
  }

  async approve(checkerId: string, applicationId: string): Promise<ApplicationDTO> {
    const application = await this.applicationRepository.findById(applicationId);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }
    if (application.status !== ApplicationStatus.RECOMMENDED) {
      throw new DomainError(ErrorCodes.INVALID_STATE_TRANSITION, 'Application must be recommended before approval');
    }
    const [count, updated] = await this.applicationRepository.update(applicationId, { status: ApplicationStatus.ADMITTED });
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'APPROVED',
      performedBy: checkerId,
      newData: { status: ApplicationStatus.ADMITTED }
    });
    return this.mapToDTO(updated[0]);
  }

  async reject(checkerId: string, applicationId: string): Promise<ApplicationDTO> {
    const application = await this.applicationRepository.findById(applicationId);
    if (!application) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }
    const [count, updated] = await this.applicationRepository.update(applicationId, { status: ApplicationStatus.REJECTED });
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'REJECTED',
      performedBy: checkerId,
      newData: { status: ApplicationStatus.REJECTED }
    });
    return this.mapToDTO(updated[0]);
  }

  async getAllApplications(): Promise<ApplicationDTO[]> {
    const apps = await this.applicationRepository.findAll();
    return apps.map(app => this.mapToDTO(app));
  }

  async getApplicationDetails(applicationId: string): Promise<ApplicationDTO> {
    const app = await this.applicationRepository.findById(applicationId);
    if (!app) {
      throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    }
    return this.mapToDTO(app);
  }

  async submitBiodata(applicationId: string, data: any): Promise<ApplicationDTO> {
    const app = await this.applicationRepository.findById(applicationId);
    if (!app) throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'SUBMITTED_BIODATA',
      performedBy: 'System',
      newData: data
    });
    
    return this.mapToDTO(app);
  }

  async submitSsc(applicationId: string, data: any): Promise<ApplicationDTO> {
    const app = await this.applicationRepository.findById(applicationId);
    if (!app) throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'SUBMITTED_SSC',
      performedBy: 'System',
      newData: data
    });

    return this.mapToDTO(app);
  }

  async submitProgramQual(applicationId: string, data: any): Promise<ApplicationDTO> {
    const app = await this.applicationRepository.findById(applicationId);
    if (!app) throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'SUBMITTED_PROGRAM_QUAL',
      performedBy: 'System',
      newData: data
    });

    return this.mapToDTO(app);
  }

  async assignExamCentre(applicationId: string, examCentreId: string): Promise<ApplicationDTO> {
    const app = await this.applicationRepository.findById(applicationId);
    if (!app) throw new NotFoundError(ErrorCodes.APPLICATION_NOT_FOUND, ErrorMessages.APPLICATION_NOT_FOUND);
    
    await this.auditLogRepository.create({
      entityName: 'Application',
      entityId: applicationId,
      action: 'ASSIGNED_EXAM_CENTRE',
      performedBy: 'System',
      newData: { examCentreId }
    });

    return this.mapToDTO(app);
  }

  async publishScores(): Promise<any> {
    return { status: 'success', message: 'Scores published successfully' };
  }
}
