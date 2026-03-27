import { ErpShell } from "../../../components/layout/erp-shell";
import { students } from "../../../lib/data";

interface StudentVaultPageProps {
  params: Promise<{ id: string }>;
}

export default async function StudentVaultPage({ params }: StudentVaultPageProps) {
  const { id } = await params;
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <ErpShell title="Student Vault" subtitle="Passport-grade profile intelligence for every student.">
        <article className="glass rounded-3xl p-6">
          <h2 className="text-2xl font-semibold">Student not found</h2>
          <p className="mt-2 text-sm text-white/70">No vault record exists for ID {id}.</p>
        </article>
      </ErpShell>
    );
  }

  return (
    <ErpShell title="Student Vault" subtitle="Passport-grade profile intelligence for every student.">
      <article className="glass rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-white/60">Passport</p>
        <h2 className="mt-2 text-3xl font-semibold">{student.fullName}</h2>
        <p className="mt-1 text-white/70">{student.program} | Semester {student.semester}</p>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">CGPA</p>
            <p className="mt-1 text-2xl text-[#F4E6C8]">{student.cgpa}</p>
          </div>
          <div className="rounded-2xl border border-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">Fee Status</p>
            <p className="mt-1 text-2xl capitalize text-[#F4E6C8]">{student.feeStatus}</p>
          </div>
          <div className="rounded-2xl border border-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">AI Performance</p>
            <p className="mt-1 text-2xl text-[#F4E6C8]">{student.aiPerformanceScore}%</p>
          </div>
        </div>
      </article>
    </ErpShell>
  );
}
