import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const students = [
  {
    id: "STU-1024",
    fullName: "Aarya Mehta",
    program: "B.Tech CSE",
    semester: 6,
    cgpa: 8.9,
    feeStatus: "pending",
    aiPerformanceScore: 91
  },
  {
    id: "STU-1048",
    fullName: "Ishan Rao",
    program: "BBA",
    semester: 4,
    cgpa: 8.1,
    feeStatus: "clear",
    aiPerformanceScore: 79
  },
  {
    id: "STU-1097",
    fullName: "Fatima Qureshi",
    program: "B.Sc Data Science",
    semester: 2,
    cgpa: 9.2,
    feeStatus: "pending",
    aiPerformanceScore: 95
  }
];

const feeLedgers = [
  {
    studentId: "STU-1024",
    academicYear: "2023-24",
    totalAmount: 192000,
    paidAmount: 188000,
    outstanding: 4000,
    fines: 500,
    otherFee: 1200,
    busFee: 22000,
    hostelFee: 48000,
    placementFee: 6000,
    examFee: 4200,
    dueDate: new Date("2024-03-20")
  },
  {
    studentId: "STU-1024",
    academicYear: "2024-25",
    totalAmount: 205000,
    paidAmount: 184000,
    outstanding: 21000,
    fines: 1250,
    otherFee: 2000,
    busFee: 25000,
    hostelFee: 52000,
    placementFee: 8500,
    examFee: 5000,
    dueDate: new Date("2025-03-25")
  },
  {
    studentId: "STU-1024",
    academicYear: "2025-26",
    totalAmount: 219500,
    paidAmount: 161000,
    outstanding: 58500,
    fines: 3200,
    otherFee: 3500,
    busFee: 28000,
    hostelFee: 56500,
    placementFee: 9900,
    examFee: 6400,
    dueDate: new Date("2026-03-30")
  }
];

const feePayments = [
  {
    id: "PAY-2025-TUITION-01",
    studentId: "STU-1024",
    academicYear: "2025-26",
    title: "Tuition Installment 1",
    amount: 62000,
    status: "paid",
    dueDate: new Date("2025-07-20"),
    description: "Core tuition fee for semester V including lab utilization and digital resource license."
  },
  {
    id: "PAY-2025-HOSTEL-01",
    studentId: "STU-1024",
    academicYear: "2025-26",
    title: "Hostel and Mess Installment",
    amount: 35000,
    status: "pending",
    dueDate: new Date("2025-09-05"),
    description: "Hostel residence and mess fee installment for current academic year."
  },
  {
    id: "PAY-2025-EXAM-01",
    studentId: "STU-1024",
    academicYear: "2025-26",
    title: "Exam and Evaluation Fee",
    amount: 6400,
    status: "pending",
    dueDate: new Date("2025-10-10"),
    description: "Examination registration, evaluation, and processing fee."
  }
];

function buildAttendanceRows() {
  const rows = [];
  const subjects = [
    { code: "CS601", title: "Data Structures" },
    { code: "CS602", title: "Operating Systems" },
    { code: "CS603", title: "DBMS" },
    { code: "CS604", title: "AI Fundamentals" }
  ];

  const start = new Date("2025-07-01");
  const end = new Date("2025-11-30");

  for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
    const day = date.getDay();
    if (day === 0) {
      continue;
    }

    for (const subject of subjects) {
      const attended = Math.random() > 0.08;
      rows.push({
        studentId: "STU-1024",
        academicYear: "2025-26",
        semester: 6,
        courseCode: subject.code,
        courseTitle: subject.title,
        attended,
        date: new Date(date)
      });
    }
  }

  return rows;
}

async function main() {
  for (const student of students) {
    await prisma.student.upsert({
      where: { id: student.id },
      update: student,
      create: student
    });
  }

  await prisma.feeLedger.deleteMany({
    where: { studentId: { in: students.map((student) => student.id) } }
  });

  await prisma.feePayment.deleteMany({
    where: { studentId: { in: students.map((student) => student.id) } }
  });

  await prisma.attendanceRecord.deleteMany({
    where: { studentId: { in: students.map((student) => student.id) } }
  });

  await prisma.feeLedger.createMany({
    data: feeLedgers
  });

  await prisma.feePayment.createMany({
    data: feePayments
  });

  await prisma.attendanceRecord.createMany({
    data: buildAttendanceRows()
  });

  console.log("Seed complete: students, attendance, fee ledger, and fee payments inserted.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
