import { Controller, Get, Param } from "@nestjs/common";
import { Roles } from "../../common/auth/roles.decorator";
import { Policies } from "../../common/auth/policies.decorator";
import { StudentVaultService } from "./student-vault.service";

@Controller("student-vault")
@Roles("admin", "faculty", "student")
export class StudentVaultController {
  constructor(private readonly studentVaultService: StudentVaultService) {}

  @Get(":id")
  @Policies("student-vault:read")
  async getStudent(@Param("id") id: string) {
    return this.studentVaultService.getById(id);
  }
}
