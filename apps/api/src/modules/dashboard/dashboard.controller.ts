import { Controller, Get } from "@nestjs/common";
import { Roles } from "../../common/auth/roles.decorator";
import { Policies } from "../../common/auth/policies.decorator";
import { DashboardService } from "./dashboard.service";

@Controller("dashboard")
@Roles("admin", "faculty")
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get("enrollment")
  @Policies("dashboard:read")
  getEnrollment() {
    return this.dashboardService.getEnrollment();
  }

  @Get("revenue")
  @Policies("dashboard:read")
  getRevenue() {
    return this.dashboardService.getRevenue();
  }
}
