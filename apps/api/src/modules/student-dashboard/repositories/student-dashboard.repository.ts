import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../common/prisma/prisma.service";

@Injectable()
export class StudentDashboardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getStudentSummary(studentId: string) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        fullName: true,
        program: true,
        semester: true,
        cgpa: true,
        feeStatus: true,
        aiPerformanceScore: true
      }
    });

    if (!student) {
      return null;
    }

    const fee = await this.prisma.feeLedger.aggregate({
      where: { studentId },
      _sum: {
        totalAmount: true,
        paidAmount: true,
        outstanding: true
      }
    });

    return {
      student,
      fee: {
        totalAmount: Number(fee._sum.totalAmount ?? 0),
        paidAmount: Number(fee._sum.paidAmount ?? 0),
        outstanding: Number(fee._sum.outstanding ?? 0)
      }
    };
  }

  async getAttendanceRecords(studentId: string) {
    return this.prisma.attendanceRecord.findMany({
      where: { studentId },
      orderBy: {
        date: "asc"
      }
    });
  }

  async getFinancialRows(studentId: string) {
    const [yearly, payments] = await Promise.all([
      this.prisma.feeLedger.findMany({
        where: { studentId },
        orderBy: {
          academicYear: "asc"
        }
      }),
      this.prisma.feePayment.findMany({
        where: { studentId },
        orderBy: {
          dueDate: "desc"
        }
      })
    ]);

    return { yearly, payments };
  }
}
