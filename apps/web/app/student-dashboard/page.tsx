import { ErpShell } from "../../components/layout/erp-shell";
import { OptionGrid } from "../../components/student/option-grid";
import { StudentTopbar } from "../../components/student/student-topbar";
import { fetchStudentOverview } from "../../lib/student-dashboard-api";
import { extraStudentFeatures, studentDashboardOptions } from "../../lib/student-dashboard";

const fallbackQuickInsights = [
  { label: "Attendance Health", value: "92.4%", note: "Safe zone" },
  { label: "Fee Standing", value: "Clear", note: "No dues" },
  { label: "Exam Preparedness", value: "81", note: "AI score" }
];

export default async function StudentDashboardPage() {
  const overview = await fetchStudentOverview();
  const quickInsights = overview?.quickInsights ?? fallbackQuickInsights;

  return (
    <ErpShell
      title="Student Dashboard"
      subtitle="A premium command center for academics, services, finance, and student life."
    >
      <StudentTopbar
        studentName={overview?.student.fullName ?? "Student"}
        notificationCount={overview?.notifications.length ?? 0}
      />

      <article className="glass rounded-3xl border border-[#1B5FAF]/20 bg-[linear-gradient(160deg,rgba(24,40,77,0.84)_0%,rgba(11,25,50,0.82)_100%)] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">Core Modules</p>
        <h2 className="mt-2 text-2xl font-semibold">Student Service Grid</h2>
        <p className="mt-2 text-sm text-white/70">
          Inspired by your provided dashboard structure with each module mapped to an actionable page.
        </p>
        <div className="mt-5">
          <OptionGrid options={studentDashboardOptions} />
        </div>
      </article>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {quickInsights.map((item) => (
          <article key={item.label} className="glass rounded-3xl p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">{item.value}</p>
            <p className="mt-2 text-sm text-white/70">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-white/60">Notifications</p>
          <h3 className="mt-2 text-xl font-semibold">Priority Feed</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {(overview?.notifications ?? ["Connect a student session token to view live notifications."]).map((item) => (
              <li key={item} className="rounded-xl bg-white/5 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-white/60">Quick Actions</p>
          <h3 className="mt-2 text-xl font-semibold">One-Tap Tasks</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {(overview?.quickActions ?? ["Open Hallticket", "Check Results", "Visit 360 View"]).map((action) => (
              <button key={action} className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-white/85">
                {action}
              </button>
            ))}
          </div>
        </article>
      </section>

      <article className="glass rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">More Features</p>
        <h3 className="mt-2 text-xl font-semibold">Beyond Standard ERP</h3>
        <p className="mt-2 text-sm text-white/70">
          Additional premium modules for wellbeing, career readiness, and communication quality.
        </p>
        <div className="mt-5">
          <OptionGrid options={extraStudentFeatures} />
        </div>
      </article>
    </ErpShell>
  );
}
