import { BadRequestException, Injectable } from "@nestjs/common";
import type { CbcsEvaluationInput, CbcsEvaluationResult } from "./entities/cbcs-evaluation.entity";
import type { CbcsCourse } from "./entities/cbcs-course.entity";

interface CbcsPlan {
  semester: number;
  coreCredits: number;
  electiveCredits: number;
  minCredits: number;
  maxCredits: number;
}

@Injectable()
export class AcademicService {
  validatePrerequisiteGraph(courseCatalog: CbcsCourse[]) {
    const byCode = new Map(courseCatalog.map((course) => [course.code, course]));
    const visitState = new Map<string, "VISITING" | "VISITED">();
    const cycles: string[][] = [];
    const missingReferences: Array<{ courseCode: string; missingCode: string }> = [];

    const dfs = (nodeCode: string, path: string[]) => {
      const state = visitState.get(nodeCode);
      if (state === "VISITING") {
        const cycleStart = path.indexOf(nodeCode);
        cycles.push(path.slice(cycleStart).concat(nodeCode));
        return;
      }

      if (state === "VISITED") {
        return;
      }

      visitState.set(nodeCode, "VISITING");
      const node = byCode.get(nodeCode);

      if (!node) {
        return;
      }

      for (const prerequisite of node.prerequisites) {
        if (!byCode.has(prerequisite)) {
          missingReferences.push({ courseCode: node.code, missingCode: prerequisite });
          continue;
        }
        dfs(prerequisite, [...path, nodeCode]);
      }

      visitState.set(nodeCode, "VISITED");
    };

    for (const course of courseCatalog) {
      dfs(course.code, []);
    }

    return {
      valid: cycles.length === 0 && missingReferences.length === 0,
      cycles,
      missingReferences
    };
  }

  evaluateSemesterMatrix(input: CbcsEvaluationInput): CbcsEvaluationResult {
    const policy = input.matrix.policies.find((item) => item.semester === input.semester);
    if (!policy) {
      throw new BadRequestException(`No semester policy found for semester ${input.semester}`);
    }

    const selectedCourses = input.courseCatalog.filter((course) => input.selectedCourseCodes.includes(course.code));
    const selectedCodes = new Set(selectedCourses.map((course) => course.code));
    const completedCodes = new Set(input.completedCourseCodes);

    const unmetPrerequisites = selectedCourses
      .map((course) => ({
        courseCode: course.code,
        missing: course.prerequisites.filter(
          (prerequisite) => !completedCodes.has(prerequisite) && !selectedCodes.has(prerequisite)
        )
      }))
      .filter((entry) => entry.missing.length > 0);

    const coreCredits = selectedCourses
      .filter((course) => course.type === "CORE")
      .reduce((sum, course) => sum + course.credits, 0);
    const electiveCredits = selectedCourses
      .filter((course) => course.type === "ELECTIVE")
      .reduce((sum, course) => sum + course.credits, 0);
    const totalCredits = coreCredits + electiveCredits;

    const violations: string[] = [];
    if (totalCredits < policy.minCredits || totalCredits > policy.maxCredits) {
      violations.push(
        `Total credits ${totalCredits} outside allowed range ${policy.minCredits}-${policy.maxCredits}`
      );
    }

    if (coreCredits < policy.minCoreCredits) {
      violations.push(
        `Core credits ${coreCredits} below required minimum ${policy.minCoreCredits}`
      );
    }

    if (electiveCredits < policy.minElectiveCredits) {
      violations.push(
        `Elective credits ${electiveCredits} below required minimum ${policy.minElectiveCredits}`
      );
    }

    if (unmetPrerequisites.length > 0) {
      violations.push("Some selected courses have unmet prerequisites");
    }

    return {
      valid: violations.length === 0,
      totalCredits,
      coreCredits,
      electiveCredits,
      unmetPrerequisites,
      violations
    };
  }

  validatePlan(plan: CbcsPlan) {
    const total = plan.coreCredits + plan.electiveCredits;

    if (total < plan.minCredits || total > plan.maxCredits) {
      throw new BadRequestException("CBCS credit constraints violated");
    }

    return {
      valid: true,
      totalCredits: total,
      semester: plan.semester
    };
  }
}
