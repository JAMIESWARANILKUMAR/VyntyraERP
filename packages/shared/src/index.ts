export type Role = "admin" | "faculty" | "student";

export interface EnrollmentAnalytics {
  totalStudents: number;
  activeCourses: number;
  retentionRate: number;
}

export interface RevenueAnalytics {
  totalCollected: number;
  pendingFees: number;
  growthPercent: number;
}

export interface StudentPassport {
  id: string;
  fullName: string;
  program: string;
  semester: number;
  cgpa: number;
  feeStatus: "clear" | "pending" | "overdue";
  aiPerformanceScore: number;
}

export const vyntyraTokens = {
  colors: {
    base: "#0A0A0B",
    surface: "#161618",
    accent: "#C5A059"
  },
  typography: {
    heading: "Geist Sans",
    data: "Inter"
  }
} as const;
