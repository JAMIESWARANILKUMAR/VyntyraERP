import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../common/prisma/prisma.service";
import type { StudentPassport } from "@vyntyra/shared";

@Injectable()
export class StudentVaultRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<StudentPassport | null> {
    const student = await this.prisma.student.findUnique({
      where: { id }
    });

    if (!student) {
      return null;
    }

    return {
      id: student.id,
      fullName: student.fullName,
      program: student.program,
      semester: student.semester,
      cgpa: student.cgpa,
      feeStatus: student.feeStatus as StudentPassport["feeStatus"],
      aiPerformanceScore: student.aiPerformanceScore
    };
  }
}
