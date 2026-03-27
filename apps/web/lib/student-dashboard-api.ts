const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

export interface StudentDashboardOverview {
  student: {
    id: string;
    fullName: string;
    program: string;
    semester: number;
  };
  quickInsights: Array<{ label: string; value: string; note: string }>;
  notifications: string[];
  quickActions: string[];
}

export interface StudentDashboardModulePayload {
  slug: string;
  title: string;
  description: string;
  status: "healthy" | "attention" | "warning";
  kpis: Array<{ label: string; value: string }>;
  actions: string[];
  lastUpdated: string;
  student: {
    id: string;
    fullName: string;
    semester: number;
    program: string;
    cgpa: number;
    feeStatus: string;
    aiPerformanceScore: number;
  };
  details:
    | {
        type: "student-info";
        profile: Array<{ label: string; value: string }>;
        contact: Array<{ label: string; value: string }>;
        academics: Array<{ label: string; value: string }>;
      }
    | {
        type: "attendance";
        dayWise: Array<{ day: string; percent: number }>;
        weekly: Array<{ week: string; percent: number }>;
        subjectWise: Array<{ subject: string; attended: number; total: number; percent: number }>;
        monthly: Array<{ month: string; percent: number }>;
        semester: { current: number; previous: number };
        academicYear: Array<{ year: string; percent: number }>;
      }
    | {
        type: "financials";
        yearly: Array<{
          academicYear: string;
          totalFee: number;
          paidFee: number;
          toBePaidFee: number;
          fines: number;
          otherFee: number;
          busFee: number;
          hostelFee: number;
          placementFee: number;
          examFee: number;
        }>;
        paymentItems: Array<{
          id: string;
          title: string;
          amount: number;
          status: "paid" | "pending";
          dueDate: string;
          description: string;
        }>;
      }
    | {
        type: "generic";
        highlights: string[];
        records: Array<{ label: string; value: string; status: "healthy" | "attention" | "warning" }>;
      };
}

async function fetchFromApi<T>(endpoint: string): Promise<T | null> {
  const token = process.env.DEMO_STUDENT_ACCESS_TOKEN;

  try {
    const response = await fetch(`${apiBase}${endpoint}`, {
      cache: "no-store",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchStudentOverview(studentId = "self") {
  return fetchFromApi<StudentDashboardOverview>(`/student-dashboard/overview?studentId=${studentId}`);
}

export async function fetchStudentModule(slug: string, studentId = "self") {
  return fetchFromApi<StudentDashboardModulePayload>(`/student-dashboard/modules/${slug}?studentId=${studentId}`);
}
