import { Faculty } from '../../models/Faculty';
import { Department } from '../../models/Department';
import { Program } from '../../models/Program';
import { ApplicationWindow } from '../../models/ApplicationWindow';
import { ProgramRequirement } from '../../models/ProgramRequirement';
import { FacultyDTO, DepartmentDTO, ProgramDTO, ApplicationWindowDTO, ProgramRequirementDTO } from '../../domain/types/AcademicTypes';

export interface IAcademicRepository {
  createFaculty(data: FacultyDTO): Promise<Faculty>;
  findAllFaculties(): Promise<Faculty[]>;
  createDepartment(data: DepartmentDTO): Promise<Department>;
  findAllDepartments(): Promise<Department[]>;
  createProgram(data: ProgramDTO): Promise<Program>;
  findAllPrograms(): Promise<Program[]>;
  findProgramById(id: string): Promise<Program | null>;
  createWindow(data: ApplicationWindowDTO): Promise<ApplicationWindow>;
  findActiveWindow(): Promise<ApplicationWindow | null>;
  findWindowById(id: string): Promise<ApplicationWindow | null>;
  findAllWindows(): Promise<ApplicationWindow[]>;
  createProgramRequirement(data: ProgramRequirementDTO): Promise<ProgramRequirement>;
  findRequirementsByProgramId(programId: string): Promise<ProgramRequirement[]>;
}

export class AcademicRepository implements IAcademicRepository {
  async createFaculty(data: FacultyDTO): Promise<Faculty> {
    return await Faculty.create(data as any);
  }

  async findAllFaculties(): Promise<Faculty[]> {
    return await Faculty.findAll();
  }

  async createDepartment(data: DepartmentDTO): Promise<Department> {
    return await Department.create(data as any);
  }

  async findAllDepartments(): Promise<Department[]> {
    return await Department.findAll();
  }

  async createProgram(data: ProgramDTO): Promise<Program> {
    return await Program.create(data as any);
  }

  async findAllPrograms(): Promise<Program[]> {
    return await Program.findAll();
  }

  async findProgramById(id: string): Promise<Program | null> {
    return await Program.findByPk(id);
  }

  async createWindow(data: ApplicationWindowDTO): Promise<ApplicationWindow> {
    return await ApplicationWindow.create(data as any);
  }

  async findActiveWindow(): Promise<ApplicationWindow | null> {
    return await ApplicationWindow.findOne({ where: { isActive: true } });
  }

  async findWindowById(id: string): Promise<ApplicationWindow | null> {
    return await ApplicationWindow.findByPk(id);
  }

  async findAllWindows(): Promise<ApplicationWindow[]> {
    return await ApplicationWindow.findAll();
  }

  async createProgramRequirement(data: ProgramRequirementDTO): Promise<ProgramRequirement> {
    return await ProgramRequirement.create(data as any);
  }

  async findRequirementsByProgramId(programId: string): Promise<ProgramRequirement[]> {
    return await ProgramRequirement.findAll({ where: { programId } });
  }
}
