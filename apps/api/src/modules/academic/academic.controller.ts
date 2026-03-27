import { Body, Controller, Post } from "@nestjs/common";
import { Roles } from "../../common/auth/roles.decorator";
import { Policies } from "../../common/auth/policies.decorator";
import { AcademicService } from "./academic.service";
import type { CbcsCourse } from "./entities/cbcs-course.entity";
import type { CbcsEvaluationInput } from "./entities/cbcs-evaluation.entity";

@Controller("academic")
@Roles("admin", "faculty")
export class AcademicController {
  constructor(private readonly academicService: AcademicService) {}

  @Post("cbcs/graph/validate")
  @Policies("academic:validate")
  validateGraph(@Body() body: { courseCatalog: CbcsCourse[] }) {
    return this.academicService.validatePrerequisiteGraph(body.courseCatalog);
  }

  @Post("cbcs/matrix/evaluate")
  @Policies("academic:validate")
  evaluateMatrix(@Body() body: CbcsEvaluationInput) {
    return this.academicService.evaluateSemesterMatrix(body);
  }

  @Post("cbcs/validate")
  @Policies("academic:validate")
  validateCbcs(
    @Body()
    body: {
      semester: number;
      coreCredits: number;
      electiveCredits: number;
      minCredits: number;
      maxCredits: number;
    }
  ) {
    return this.academicService.validatePlan(body);
  }
}
