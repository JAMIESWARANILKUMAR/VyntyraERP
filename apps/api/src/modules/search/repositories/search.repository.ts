import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../common/prisma/prisma.service";

@Injectable()
export class SearchRepository {
  constructor(private readonly prisma: PrismaService) {}

  async globalSearch(query: string) {
    const [students, courses] = (await Promise.all([
      this.prisma.student.findMany({
        where: {
          OR: [
            { id: { contains: query, mode: "insensitive" } },
            { fullName: { contains: query, mode: "insensitive" } }
          ]
        },
        take: 10,
        select: {
          id: true,
          fullName: true
        }
      }),
      this.prisma.course.findMany({
        where: {
          OR: [
            { code: { contains: query, mode: "insensitive" } },
            { title: { contains: query, mode: "insensitive" } }
          ]
        },
        take: 10,
        select: {
          id: true,
          code: true,
          title: true
        }
      })
    ])) as [Array<{ id: string; fullName: string }>, Array<{ id: string; code: string; title: string }>];

    const staticEntities = [
      { id: "FAC-01", label: "Dr. Kavya Sharma", kind: "Faculty" },
      { id: "RPT-ENR", label: "Enrollment Delta Report", kind: "Report" }
    ].filter((entity) => `${entity.id} ${entity.label} ${entity.kind}`.toLowerCase().includes(query.toLowerCase()));

    return [
      ...students.map((student) => ({ id: student.id, label: student.fullName, kind: "Student" })),
      ...courses.map((course) => ({ id: course.id, label: `${course.code} ${course.title}`, kind: "Course" })),
      ...staticEntities
    ];
  }
}
