import { Module } from "@nestjs/common";
import { StudentVaultController } from "./student-vault.controller";
import { StudentVaultService } from "./student-vault.service";
import { StudentVaultRepository } from "./repositories/student-vault.repository";

@Module({
  controllers: [StudentVaultController],
  providers: [StudentVaultService, StudentVaultRepository]
})
export class StudentVaultModule {}
