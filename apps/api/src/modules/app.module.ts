import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { DashboardModule } from "./dashboard/dashboard.module";
import { AcademicModule } from "./academic/academic.module";
import { StudentVaultModule } from "./student-vault/student-vault.module";
import { SearchModule } from "./search/search.module";
import { StudentDashboardModule } from "./student-dashboard/student-dashboard.module";
import { PrismaModule } from "../common/prisma/prisma.module";
import { SupabaseAuthGuard } from "../common/auth/supabase-auth.guard";

@Module({
  imports: [PrismaModule, DashboardModule, AcademicModule, StudentVaultModule, SearchModule, StudentDashboardModule],
  providers: [
    {
      provide: APP_GUARD,
      useClass: SupabaseAuthGuard
    }
  ]
})
export class AppModule {}
