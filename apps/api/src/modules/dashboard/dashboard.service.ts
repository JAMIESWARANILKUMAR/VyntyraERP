import { Injectable } from "@nestjs/common";
import type { EnrollmentAnalytics, RevenueAnalytics } from "@vyntyra/shared";
import { DashboardRepository } from "./repositories/dashboard.repository";

@Injectable()
export class DashboardService {
  constructor(private readonly dashboardRepository: DashboardRepository) {}

  async getEnrollment(): Promise<EnrollmentAnalytics> {
    return this.dashboardRepository.getEnrollmentAnalytics();
  }

  async getRevenue(): Promise<RevenueAnalytics> {
    return this.dashboardRepository.getRevenueAnalytics();
  }
}
