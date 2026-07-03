import { IAcademicRepository } from '../infrastructure/repositories/AcademicRepository';
import { FacultyDTO, DepartmentDTO, ProgramDTO, ApplicationWindowDTO } from '../domain/types/AcademicTypes';
import { Roles } from '../domain/enums/Roles';
import { ErrorCodes } from '../domain/enums/ErrorCodes';
import { ErrorMessages } from '../domain/enums/ErrorMessages';
import { ForbiddenError } from '../domain/errors/AppError';
import { Faculty } from '../models/Faculty';
import { Department } from '../models/Department';
import { Program } from '../models/Program';
import { ApplicationWindow } from '../models/ApplicationWindow';

export class AcademicUseCase {
  constructor(private academicRepository: IAcademicRepository) {}

  private mapFacultyToDTO(faculty: Faculty): FacultyDTO {
    return { id: faculty.id, name: faculty.name, code: faculty.code };
  }

  private mapDepartmentToDTO(dept: Department): DepartmentDTO {
    return { id: dept.id, facultyId: dept.facultyId, name: dept.name, code: dept.code };
  }

  private mapProgramToDTO(program: Program): ProgramDTO {
    return { id: program.id, departmentId: program.departmentId, name: program.name, code: program.code, degreeType: program.degreeType };
  }

  private mapWindowToDTO(window: ApplicationWindow): ApplicationWindowDTO {
    return { id: window.id, title: window.title, academicYear: window.academicYear, session: window.session, startDate: window.startDate, endDate: window.endDate, isActive: window.isActive };
  }

  async createFaculty(data: FacultyDTO, adminRole: string): Promise<FacultyDTO> {
    if (adminRole !== Roles.SYSTEM_ADMIN && adminRole !== Roles.SUPER_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED);
    }
    const result = await this.academicRepository.createFaculty(data);
    return this.mapFacultyToDTO(result);
  }

  async createDepartment(data: DepartmentDTO, adminRole: string): Promise<DepartmentDTO> {
    if (adminRole !== Roles.SYSTEM_ADMIN && adminRole !== Roles.SUPER_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED);
    }
    const result = await this.academicRepository.createDepartment(data);
    return this.mapDepartmentToDTO(result);
  }

  async createProgram(data: ProgramDTO, adminRole: string): Promise<ProgramDTO> {
    if (adminRole !== Roles.SYSTEM_ADMIN && adminRole !== Roles.SUPER_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED);
    }
    const result = await this.academicRepository.createProgram(data);
    return this.mapProgramToDTO(result);
  }

  async createApplicationWindow(data: ApplicationWindowDTO, adminRole: string): Promise<ApplicationWindowDTO> {
    if (adminRole !== Roles.SYSTEM_ADMIN && adminRole !== Roles.SUPER_ADMIN) {
      throw new ForbiddenError(ErrorCodes.FORBIDDEN, ErrorMessages.NOT_AUTHORIZED);
    }
    const result = await this.academicRepository.createWindow(data);
    return this.mapWindowToDTO(result);
  }

  async getPrograms(): Promise<ProgramDTO[]> {
    const results = await this.academicRepository.findAllPrograms();
    return results.map(p => this.mapProgramToDTO(p));
  }

  async getFaculties(): Promise<FacultyDTO[]> {
    const results = await this.academicRepository.findAllFaculties();
    return results.map(f => this.mapFacultyToDTO(f));
  }

  async getDepartments(): Promise<DepartmentDTO[]> {
    const results = await this.academicRepository.findAllDepartments();
    return results.map(d => this.mapDepartmentToDTO(d));
  }

  async getWindows(): Promise<ApplicationWindowDTO[]> {
    const results = await this.academicRepository.findAllWindows();
    return results.map(w => this.mapWindowToDTO(w));
  }
}
