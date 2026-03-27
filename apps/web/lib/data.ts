import type { StudentPassport } from "@vyntyra/shared";

export const missionMetrics = {
  enrollmentToday: 1842,
  revenueToday: 321400,
  pendingFees: 87450,
  retentionRate: 94.1
};

export const students: StudentPassport[] = [
  {
    id: "STU-1024",
    fullName: "Aarya Mehta",
    program: "B.Tech CSE",
    semester: 6,
    cgpa: 8.9,
    feeStatus: "clear",
    aiPerformanceScore: 91
  },
  {
    id: "STU-1048",
    fullName: "Ishan Rao",
    program: "BBA",
    semester: 4,
    cgpa: 8.1,
    feeStatus: "pending",
    aiPerformanceScore: 79
  },
  {
    id: "STU-1097",
    fullName: "Fatima Qureshi",
    program: "B.Sc Data Science",
    semester: 2,
    cgpa: 9.2,
    feeStatus: "clear",
    aiPerformanceScore: 95
  }
];

export const commandEntities = [
  ...students.map((student) => ({
    id: student.id,
    label: `${student.fullName} (${student.id})`,
    type: "Student",
    href: `/student-vault/${student.id}`
  })),
  { id: "FAC-01", label: "Dr. Kavya Sharma", type: "Faculty", href: "/faculty" },
  { id: "RPT-ENR", label: "Enrollment Delta Report", type: "Report", href: "/reports" },
  { id: "SCR-ADM", label: "Admissions Atelier", type: "Screen", href: "/admissions" },
  { id: "SCR-FEE", label: "Fee Treasury", type: "Screen", href: "/fees" },
  { id: "SCR-FAC", label: "Faculty Atelier", type: "Screen", href: "/faculty" },
  { id: "SCR-REP", label: "Reports Gallery", type: "Screen", href: "/reports" },
  { id: "SCR-MIS", label: "Mission Control", type: "Screen", href: "/" },
  { id: "SCR-STD", label: "Student Dashboard", type: "Screen", href: "/student-dashboard" },
  { id: "STD-SI", label: "Student Info", type: "Student Module", href: "/student-dashboard/student-info" },
  { id: "STD-CE", label: "Course Enrollment", type: "Student Module", href: "/student-dashboard/course-enrollment" },
  { id: "STD-RG", label: "Regulation", type: "Student Module", href: "/student-dashboard/regulation" },
  { id: "STD-AT", label: "Attendance", type: "Student Module", href: "/student-dashboard/attendance" },
  { id: "STD-TT", label: "Time Table", type: "Student Module", href: "/student-dashboard/time-table" },
  { id: "STD-HT", label: "Hallticket", type: "Student Module", href: "/student-dashboard/hallticket" },
  { id: "STD-RS", label: "Results", type: "Student Module", href: "/student-dashboard/results" },
  { id: "STD-HS", label: "Hostel", type: "Student Module", href: "/student-dashboard/hostel" },
  { id: "STD-TR", label: "Transport", type: "Student Module", href: "/student-dashboard/transport" },
  { id: "STD-FN", label: "Financials", type: "Student Module", href: "/student-dashboard/financials" },
  { id: "STD-FP", label: "Fee Permission", type: "Student Module", href: "/student-dashboard/fee-permission" },
  { id: "STD-FC", label: "Fee Card", type: "Student Module", href: "/student-dashboard/fee-card" },
  { id: "STD-V3", label: "360 View", type: "Student Module", href: "/student-dashboard/view-360" },
  { id: "STD-FB", label: "Feedback", type: "Student Module", href: "/student-dashboard/feedback" },
  { id: "STD-CC", label: "Career Compass", type: "Student Module", href: "/student-dashboard/career-compass" },
  { id: "STD-WL", label: "Wellness", type: "Student Module", href: "/student-dashboard/wellness" },
  { id: "STD-AH", label: "Announcements Hub", type: "Student Module", href: "/student-dashboard/announcements-hub" }
];
