export interface FacultyDTO {
  id?: string;
  name: string;
  code: string;
  description?: string;
}

export interface DepartmentDTO {
  id?: string;
  facultyId: string;
  name: string;
  code: string;
  description?: string;
}

export interface ProgramDTO {
  id?: string;
  departmentId: string;
  name: string;
  code: string;
  degreeType: string;
}

export interface ProgramRequirementDTO {
  id?: string;
  programId: string;
  mandatorySubjects: string[];
  minScore: number;
}

export interface ApplicationWindowDTO {
  id?: string;
  title: string;
  academicYear: string;
  session: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}
