export type CbcsCourseType = "CORE" | "ELECTIVE";

export interface CbcsCourse {
  code: string;
  title: string;
  credits: number;
  type: CbcsCourseType;
  offeredInSemesters: number[];
  prerequisites: string[];
}
