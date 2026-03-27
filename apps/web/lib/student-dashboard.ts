export interface StudentDashboardOption {
  slug: string;
  title: string;
  shortCode: string;
  description: string;
  category: "academic" | "services" | "finance" | "insight";
}

export const studentDashboardOptions: StudentDashboardOption[] = [
  {
    slug: "student-info",
    title: "Student Info",
    shortCode: "SI",
    description: "Core profile, enrollment metadata, and institutional identity.",
    category: "academic"
  },
  {
    slug: "course-enrollment",
    title: "Course Enrollment",
    shortCode: "CE",
    description: "Register and track CBCS subject allocations in real time.",
    category: "academic"
  },
  {
    slug: "regulation",
    title: "Regulation",
    shortCode: "RG",
    description: "Semester rules, prerequisites, and compliance policies.",
    category: "academic"
  },
  {
    slug: "attendance",
    title: "Attendance",
    shortCode: "AT",
    description: "Daily attendance ledger with shortage alerts and trends.",
    category: "academic"
  },
  {
    slug: "time-table",
    title: "Time Table",
    shortCode: "TT",
    description: "Weekly class planner with lab and faculty timelines.",
    category: "academic"
  },
  {
    slug: "hallticket",
    title: "Hallticket",
    shortCode: "HT",
    description: "Exam admit cards and seat mapping with validation checks.",
    category: "services"
  },
  {
    slug: "results",
    title: "Results",
    shortCode: "RS",
    description: "Term performance, SGPA-CGPA trendline, and rank snapshots.",
    category: "academic"
  },
  {
    slug: "hostel",
    title: "Hostel",
    shortCode: "HS",
    description: "Room allocation, maintenance tickets, and mess updates.",
    category: "services"
  },
  {
    slug: "transport",
    title: "Transport",
    shortCode: "TR",
    description: "Route passes, vehicle schedules, and GPS departure alerts.",
    category: "services"
  },
  {
    slug: "financials",
    title: "Financials",
    shortCode: "FN",
    description: "Fee ledger, receipts, concessions, and payment history.",
    category: "finance"
  },
  {
    slug: "fee-permission",
    title: "Fee Permission",
    shortCode: "FP",
    description: "Deferred payment requests and approval workflow tracking.",
    category: "finance"
  },
  {
    slug: "fee-card",
    title: "Fee Card",
    shortCode: "FC",
    description: "Digitally signed card for semester-level fee compliance.",
    category: "finance"
  },
  {
    slug: "view-360",
    title: "360 View",
    shortCode: "V3",
    description: "Unified timeline of academics, finance, services, and alerts.",
    category: "insight"
  },
  {
    slug: "feedback",
    title: "Feedback",
    shortCode: "FB",
    description: "Confidential faculty and service feedback with action status.",
    category: "insight"
  }
];

export const extraStudentFeatures: StudentDashboardOption[] = [
  {
    slug: "career-compass",
    title: "Career Compass",
    shortCode: "CC",
    description: "Placement readiness score and curated role pathways.",
    category: "insight"
  },
  {
    slug: "wellness",
    title: "Wellness",
    shortCode: "WL",
    description: "Counseling slots, stress check-ins, and wellbeing nudges.",
    category: "services"
  },
  {
    slug: "announcements-hub",
    title: "Announcements Hub",
    shortCode: "AH",
    description: "Priority circulars, exam notices, and event broadcasts.",
    category: "services"
  }
];

export function getStudentDashboardOption(slug: string): StudentDashboardOption | undefined {
  return [...studentDashboardOptions, ...extraStudentFeatures].find((item) => item.slug === slug);
}
