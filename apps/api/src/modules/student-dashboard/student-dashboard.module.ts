import { Module } from "@nestjs/common";
import { StudentDashboardController } from "./student-dashboard.controller";
import { StudentDashboardService } from "./student-dashboard.service";
import { StudentDashboardRepository } from "./repositories/student-dashboard.repository";

@Module({
  controllers: [StudentDashboardController],
  providers: [StudentDashboardService, StudentDashboardRepository]
})
export class StudentDashboardModule {}
