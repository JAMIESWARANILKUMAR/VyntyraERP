import type { CbcsCourse } from "./cbcs-course.entity";
import type { ProgramMatrix } from "./semester-policy.entity";

export interface CbcsEvaluationInput {
  semester: number;
  selectedCourseCodes: string[];
  completedCourseCodes: string[];
  courseCatalog: CbcsCourse[];
  matrix: ProgramMatrix;
}

export interface CbcsEvaluationResult {
  valid: boolean;
  totalCredits: number;
  coreCredits: number;
  electiveCredits: number;
  unmetPrerequisites: Array<{ courseCode: string; missing: string[] }>;
  violations: string[];
}
