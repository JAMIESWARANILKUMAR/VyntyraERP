import { MissionControl } from "../components/dashboard/mission-control";
import { StudentPassportCard } from "../components/dashboard/student-passport";
import { ErpShell } from "../components/layout/erp-shell";
import { students } from "../lib/data";

export default function HomePage() {
  return (
    <ErpShell
      title="Academic Mission Control"
      subtitle="A 2026 ultra-premium ERP cockpit for administrators and faculty."
    >
        <MissionControl />
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <StudentPassportCard student={students[0]} />
          <article className="glass rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/60">Academic Engine</p>
            <h2 className="mt-2 text-2xl font-semibold">CBCS Program Intelligence</h2>
            <p className="mt-3 text-sm text-white/70">
              Configure semester blueprints, elective baskets, and credit constraints with clean modular policies.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li>Core and elective credit checks per semester</li>
              <li>Pre-requisite graph validation for course registration</li>
              <li>Real-time alerts for at-risk progression trajectories</li>
            </ul>
          </article>
        </div>
    </ErpShell>
  );
}
