import { Injectable, NotFoundException } from "@nestjs/common";
import type { StudentPassport } from "@vyntyra/shared";
import { StudentVaultRepository } from "./repositories/student-vault.repository";

@Injectable()
export class StudentVaultService {
  constructor(private readonly studentVaultRepository: StudentVaultRepository) {}

  async getById(id: string): Promise<StudentPassport> {
    const student = await this.studentVaultRepository.findById(id);
    if (!student) {
      throw new NotFoundException("Student not found");
    }
    return student;
  }
}
