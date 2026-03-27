export interface SemesterPolicy {
  semester: number;
  minCredits: number;
  maxCredits: number;
  minCoreCredits: number;
  minElectiveCredits: number;
}

export interface ProgramMatrix {
  programCode: string;
  policies: SemesterPolicy[];
}
