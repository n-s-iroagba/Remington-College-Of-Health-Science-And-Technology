export interface ApplicationDTO {
  id: string;
  applicantId: string;
  programId: string;
  applicationWindowId: string;
  status: string;
  score: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}
