import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../common/prisma/prisma.service";
import type { EnrollmentAnalytics, RevenueAnalytics } from "@vyntyra/shared";

@Injectable()
export class DashboardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getEnrollmentAnalytics(): Promise<EnrollmentAnalytics> {
    const [totalStudents, activeCourses, retainedStudents] = await Promise.all([
      this.prisma.student.count(),
      this.prisma.course.count(),
      this.prisma.student.count({
        where: {
          cgpa: {
            gte: 6.0
          }
        }
      })
    ]);

    const retentionRate = totalStudents > 0 ? Number(((retainedStudents / totalStudents) * 100).toFixed(2)) : 0;

    return {
      totalStudents,
      activeCourses,
      retentionRate
    };
  }

  async getRevenueAnalytics(): Promise<RevenueAnalytics> {
    const aggregated = await this.prisma.feeLedger.aggregate({
      _sum: {
        paidAmount: true,
        outstanding: true
      }
    });

    const totalCollected = Number(aggregated._sum.paidAmount ?? 0);
    const pendingFees = Number(aggregated._sum.outstanding ?? 0);
    const growthPercent = totalCollected > 0 ? Number(((totalCollected / (totalCollected + pendingFees)) * 12).toFixed(2)) : 0;

    return {
      totalCollected,
      pendingFees,
      growthPercent
    };
  }
}
