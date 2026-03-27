import { Injectable, NotFoundException } from "@nestjs/common";
import { StudentDashboardRepository } from "./repositories/student-dashboard.repository";

type ModuleStatus = "healthy" | "attention" | "warning";

type ModuleDetailPayload =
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

interface ModuleDescriptor {
  title: string;
  description: string;
  status: ModuleStatus;
  kpis: Array<{ label: string; value: string }>;
  actions: string[];
}

const moduleCatalog: Record<string, ModuleDescriptor> = {
  "student-info": {
    title: "Student Info",
    description: "Master profile and enrollment metadata.",
    status: "healthy",
    kpis: [
      { label: "Identity Verified", value: "Yes" },
      { label: "Profile Completeness", value: "96%" }
    ],
    actions: ["Update profile", "Download ID sheet", "Verify contact details"]
  },
  "course-enrollment": {
    title: "Course Enrollment",
    description: "CBCS enrollment and basket decisions.",
    status: "attention",
    kpis: [
      { label: "Registered Credits", value: "21" },
      { label: "Electives Chosen", value: "2" }
    ],
    actions: ["Add/drop courses", "Validate prerequisites", "Lock registration"]
  },
  regulation: {
    title: "Regulation",
    description: "Policy compliance and academic regulation mapping.",
    status: "healthy",
    kpis: [
      { label: "Compliance", value: "100%" },
      { label: "Backlog Risk", value: "Low" }
    ],
    actions: ["Read policy", "Compare curriculum", "Raise exception"]
  },
  attendance: {
    title: "Attendance",
    description: "Attendance trends and shortage management.",
    status: "attention",
    kpis: [
      { label: "Overall", value: "92.4%" },
      { label: "Critical Courses", value: "1" }
    ],
    actions: ["View subject-wise report", "Apply condonation", "Notify mentor"]
  },
  "time-table": {
    title: "Time Table",
    description: "Weekly planner with timetable updates.",
    status: "healthy",
    kpis: [
      { label: "Classes Today", value: "5" },
      { label: "Labs This Week", value: "2" }
    ],
    actions: ["Download planner", "Sync calendar", "Set reminders"]
  },
  hallticket: {
    title: "Hallticket",
    description: "Exam hall ticket readiness and allocation.",
    status: "healthy",
    kpis: [
      { label: "Exam Windows", value: "2" },
      { label: "Seat Assigned", value: "Yes" }
    ],
    actions: ["Download hallticket", "Verify exam center", "Raise correction"]
  },
  results: {
    title: "Results",
    description: "Term outcomes and GPA progression.",
    status: "healthy",
    kpis: [
      { label: "Current CGPA", value: "8.90" },
      { label: "SGPA Delta", value: "+0.3" }
    ],
    actions: ["View transcript", "Download marksheet", "Request revaluation"]
  },
  hostel: {
    title: "Hostel",
    description: "Accommodation, mess and maintenance services.",
    status: "healthy",
    kpis: [
      { label: "Room", value: "B-204" },
      { label: "Tickets Open", value: "0" }
    ],
    actions: ["Request maintenance", "Check mess menu", "View hostel dues"]
  },
  transport: {
    title: "Transport",
    description: "Route and commute management.",
    status: "healthy",
    kpis: [
      { label: "Route", value: "R-12" },
      { label: "Pickup ETA", value: "07:55" }
    ],
    actions: ["Track bus", "Change route", "Renew pass"]
  },
  financials: {
    title: "Financials",
    description: "Fee ledger, receipts and concessions.",
    status: "warning",
    kpis: [
      { label: "Due", value: "Check overview" },
      { label: "Installments", value: "2" }
    ],
    actions: ["Pay dues", "Download receipts", "Request concession"]
  },
  "fee-permission": {
    title: "Fee Permission",
    description: "Deferred fee approvals and status tracking.",
    status: "attention",
    kpis: [
      { label: "Open Requests", value: "1" },
      { label: "Last Decision", value: "Pending" }
    ],
    actions: ["Create request", "Upload proof", "Track approval"]
  },
  "fee-card": {
    title: "Fee Card",
    description: "Digitally signed financial compliance card.",
    status: "healthy",
    kpis: [
      { label: "Card Status", value: "Active" },
      { label: "Signature", value: "Verified" }
    ],
    actions: ["View card", "Export PDF", "Share verification"]
  },
  "view-360": {
    title: "360 View",
    description: "Unified timeline across all student systems.",
    status: "healthy",
    kpis: [
      { label: "Alerts", value: "2" },
      { label: "Health Score", value: "87" }
    ],
    actions: ["Open timeline", "Filter events", "Share with mentor"]
  },
  feedback: {
    title: "Feedback",
    description: "Faculty and service feedback workflows.",
    status: "healthy",
    kpis: [
      { label: "Pending", value: "1" },
      { label: "Submitted", value: "7" }
    ],
    actions: ["Submit feedback", "View responses", "Escalate issue"]
  },
  "career-compass": {
    title: "Career Compass",
    description: "Placement readiness and pathways.",
    status: "healthy",
    kpis: [
      { label: "Readiness", value: "78" },
      { label: "Target Roles", value: "4" }
    ],
    actions: ["Build roadmap", "Practice test", "Book counselor"]
  },
  wellness: {
    title: "Wellness",
    description: "Wellbeing check-ins and counseling.",
    status: "healthy",
    kpis: [
      { label: "Wellness Index", value: "82" },
      { label: "Sessions", value: "1 booked" }
    ],
    actions: ["Check in", "Book counselor", "Read resources"]
  },
  "announcements-hub": {
    title: "Announcements Hub",
    description: "Critical circulars and notices.",
    status: "attention",
    kpis: [
      { label: "Unread", value: "3" },
      { label: "Urgent", value: "1" }
    ],
    actions: ["Mark as read", "Pin notice", "Enable alerts"]
  }
};

@Injectable()
export class StudentDashboardService {
  constructor(private readonly studentDashboardRepository: StudentDashboardRepository) {}

  async getOverview(studentId: string) {
    const summary = await this.studentDashboardRepository.getStudentSummary(studentId);

    if (!summary) {
      throw new NotFoundException("Student not found for dashboard overview");
    }

    const { student, fee } = summary;

    return {
      student: {
        id: student.id,
        fullName: student.fullName,
        program: student.program,
        semester: student.semester
      },
      quickInsights: [
        { label: "Attendance Health", value: "92.4%", note: "Safe zone" },
        {
          label: "Fee Standing",
          value: fee.outstanding > 0 ? "Pending" : "Clear",
          note: `Outstanding Rs ${fee.outstanding.toLocaleString()}`
        },
        { label: "Exam Preparedness", value: String(student.aiPerformanceScore), note: "AI score" }
      ],
      notifications: [
        "Mid-semester exam schedule has been published.",
        "One attendance-critical course needs review.",
        "Fee ledger sync completed successfully."
      ],
      quickActions: ["Download hallticket", "View latest results", "Open 360 View"]
    };
  }

  async getModule(slug: string, studentId: string) {
    const summary = await this.studentDashboardRepository.getStudentSummary(studentId);

    if (!summary) {
      throw new NotFoundException("Student not found for dashboard module");
    }

    const moduleData = moduleCatalog[slug];
    if (!moduleData) {
      throw new NotFoundException("Student module not found");
    }

    return {
      slug,
      title: moduleData.title,
      description: moduleData.description,
      status: moduleData.status,
      kpis: moduleData.kpis,
      actions: moduleData.actions,
      lastUpdated: new Date().toISOString(),
      student: {
        id: summary.student.id,
        fullName: summary.student.fullName,
        semester: summary.student.semester,
        program: summary.student.program,
        cgpa: summary.student.cgpa,
        feeStatus: summary.student.feeStatus,
        aiPerformanceScore: summary.student.aiPerformanceScore
      },
      details: await this.buildDetails(slug, summary)
    };
  }

  private async buildDetails(
    slug: string,
    summary: NonNullable<Awaited<ReturnType<StudentDashboardRepository["getStudentSummary"]>>>
  ): Promise<ModuleDetailPayload> {
    if (slug === "student-info") {
      return {
        type: "student-info",
        profile: [
          { label: "Student ID", value: summary.student.id },
          { label: "Full Name", value: summary.student.fullName },
          { label: "Program", value: summary.student.program },
          { label: "Semester", value: String(summary.student.semester) }
        ],
        contact: [
          { label: "Institutional Email", value: `${summary.student.id.toLowerCase()}@student.vyntyra.edu` },
          { label: "Primary Contact", value: "+91 90000 11223" },
          { label: "Emergency Contact", value: "+91 90000 44556" },
          { label: "Address", value: "International Student Residency Block, Sector 5" }
        ],
        academics: [
          { label: "Current CGPA", value: summary.student.cgpa.toFixed(2) },
          { label: "AI Performance Score", value: `${summary.student.aiPerformanceScore}` },
          {
            label: "Academic Standing",
            value: summary.student.cgpa >= 8 ? "Distinction Band" : "Good Standing"
          },
          { label: "Fee Status", value: summary.student.feeStatus }
        ]
      };
    }

    if (slug === "attendance") {
      const records = await this.studentDashboardRepository.getAttendanceRecords(summary.student.id);

      if (records.length === 0) {
        return {
          type: "attendance",
          dayWise: [],
          weekly: [],
          subjectWise: [],
          monthly: [],
          semester: { current: 0, previous: 0 },
          academicYear: []
        };
      }

      const dayMap = new Map<string, { attended: number; total: number }>();
      const weeklyMap = new Map<string, { attended: number; total: number }>();
      const subjectMap = new Map<string, { attended: number; total: number }>();
      const monthlyMap = new Map<string, { attended: number; total: number }>();
      const semesterMap = new Map<number, { attended: number; total: number }>();
      const yearMap = new Map<string, { attended: number; total: number }>();

      for (const record of records) {
        const day = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(record.date);
        const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(record.date);
        const week = `Week ${Math.floor((record.date.getDate() - 1) / 7) + 1}`;

        const dayEntry = dayMap.get(day) ?? { attended: 0, total: 0 };
        dayEntry.total += 1;
        dayEntry.attended += record.attended ? 1 : 0;
        dayMap.set(day, dayEntry);

        const weekEntry = weeklyMap.get(week) ?? { attended: 0, total: 0 };
        weekEntry.total += 1;
        weekEntry.attended += record.attended ? 1 : 0;
        weeklyMap.set(week, weekEntry);

        const subjectEntry = subjectMap.get(record.courseTitle) ?? { attended: 0, total: 0 };
        subjectEntry.total += 1;
        subjectEntry.attended += record.attended ? 1 : 0;
        subjectMap.set(record.courseTitle, subjectEntry);

        const monthEntry = monthlyMap.get(month) ?? { attended: 0, total: 0 };
        monthEntry.total += 1;
        monthEntry.attended += record.attended ? 1 : 0;
        monthlyMap.set(month, monthEntry);

        const semEntry = semesterMap.get(record.semester) ?? { attended: 0, total: 0 };
        semEntry.total += 1;
        semEntry.attended += record.attended ? 1 : 0;
        semesterMap.set(record.semester, semEntry);

        const yearEntry = yearMap.get(record.academicYear) ?? { attended: 0, total: 0 };
        yearEntry.total += 1;
        yearEntry.attended += record.attended ? 1 : 0;
        yearMap.set(record.academicYear, yearEntry);
      }

      const pct = (attended: number, total: number) => (total === 0 ? 0 : Number(((attended / total) * 100).toFixed(1)));

      const sortedSemesters = [...semesterMap.entries()].sort((a, b) => a[0] - b[0]);
      const currentSemester = sortedSemesters[sortedSemesters.length - 1];
      const previousSemester = sortedSemesters[sortedSemesters.length - 2];

      return {
        type: "attendance",
        dayWise: [...dayMap.entries()].map(([day, entry]) => ({ day, percent: pct(entry.attended, entry.total) })),
        weekly: [...weeklyMap.entries()].map(([week, entry]) => ({ week, percent: pct(entry.attended, entry.total) })),
        subjectWise: [...subjectMap.entries()].map(([subject, entry]) => ({
          subject,
          attended: entry.attended,
          total: entry.total,
          percent: pct(entry.attended, entry.total)
        })),
        monthly: [...monthlyMap.entries()].map(([month, entry]) => ({ month, percent: pct(entry.attended, entry.total) })),
        semester: {
          current: currentSemester ? pct(currentSemester[1].attended, currentSemester[1].total) : 0,
          previous: previousSemester ? pct(previousSemester[1].attended, previousSemester[1].total) : 0
        },
        academicYear: [...yearMap.entries()].map(([year, entry]) => ({ year, percent: pct(entry.attended, entry.total) }))
      };
    }

    if (slug === "financials") {
      const { yearly, payments } = await this.studentDashboardRepository.getFinancialRows(summary.student.id);

      return {
        type: "financials",
        yearly: yearly.map((row) => ({
          academicYear: row.academicYear,
          totalFee: Number(row.totalAmount),
          paidFee: Number(row.paidAmount),
          toBePaidFee: Number(row.outstanding),
          fines: Number(row.fines),
          otherFee: Number(row.otherFee),
          busFee: Number(row.busFee),
          hostelFee: Number(row.hostelFee),
          placementFee: Number(row.placementFee),
          examFee: Number(row.examFee)
        })),
        paymentItems: payments.map((item) => ({
          id: item.id,
          title: item.title,
          amount: Number(item.amount),
          status: item.status === "paid" ? "paid" : "pending",
          dueDate: item.dueDate.toISOString().slice(0, 10),
          description: item.description
        }))
      };
    }

    return {
      type: "generic",
      highlights: [
        "Live synchronization enabled for this module.",
        "All actions are tracked with audit-grade event history.",
        "International accessibility and mobile-first compliance are active."
      ],
      records: [
        { label: "Current Status", value: moduleCatalog[slug].status, status: moduleCatalog[slug].status },
        { label: "Last Review", value: "Reviewed by advisor", status: "healthy" },
        { label: "Attention Items", value: "1 pending action", status: "attention" }
      ]
    };
  }
}
