import { Controller, Get, Param, Query, Req } from "@nestjs/common";
import { Roles } from "../../common/auth/roles.decorator";
import { Policies } from "../../common/auth/policies.decorator";
import type { AuthenticatedUser } from "../../common/auth/auth.types";
import { StudentDashboardService } from "./student-dashboard.service";

interface RequestWithUser {
  user: AuthenticatedUser;
}

@Controller("student-dashboard")
@Roles("student")
@Policies("student-dashboard:read")
export class StudentDashboardController {
  constructor(private readonly studentDashboardService: StudentDashboardService) {}

  @Get("overview")
  getOverview(@Req() req: RequestWithUser, @Query("studentId") studentId?: string) {
    const targetStudentId = !studentId || studentId === "self" ? req.user.id : studentId;
    return this.studentDashboardService.getOverview(targetStudentId);
  }

  @Get("modules/:slug")
  getModule(@Req() req: RequestWithUser, @Param("slug") slug: string, @Query("studentId") studentId?: string) {
    const targetStudentId = !studentId || studentId === "self" ? req.user.id : studentId;
    return this.studentDashboardService.getModule(slug, targetStudentId);
  }
}
