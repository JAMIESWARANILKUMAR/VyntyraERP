import type { StudentPassport } from "@vyntyra/shared";

interface StudentPassportCardProps {
  student: StudentPassport;
}

export function StudentPassportCard({ student }: StudentPassportCardProps) {
  return (
    <article className="glass rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.18em] text-white/60">Student Vault</p>
      <h3 className="mt-2 text-2xl font-semibold tracking-wide">{student.fullName}</h3>
      <p className="text-sm text-white/70">{student.program} • Sem {student.semester}</p>

      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-white/50">CGPA</dt>
          <dd className="text-lg font-medium">{student.cgpa}</dd>
        </div>
        <div>
          <dt className="text-white/50">Fee Status</dt>
          <dd className="text-lg font-medium capitalize">{student.feeStatus}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-white/50">AI Predicted Performance</dt>
          <dd className="mt-1 h-2 rounded bg-white/10">
            <span
              className="block h-2 rounded bg-[#C5A059]"
              style={{ width: `${student.aiPerformanceScore}%` }}
            />
          </dd>
        </div>
      </dl>
    </article>
  );
}
