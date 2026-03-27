import { ErpShell } from "../../components/layout/erp-shell";

const reports = [
  { name: "Enrollment Delta", cadence: "Daily", owner: "Admissions Office" },
  { name: "Fee Risk Radar", cadence: "Weekly", owner: "Finance Cell" },
  { name: "Faculty Throughput", cadence: "Monthly", owner: "Academic Council" },
  { name: "CBCS Compliance", cadence: "Per Semester", owner: "Dean Academics" }
];

export default function ReportsPage() {
  return (
    <ErpShell title="Reports Gallery" subtitle="Executive intelligence with sharp, boardroom-ready exports.">
      <article className="glass rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-white/60">Report Catalog</p>
        <h2 className="mt-2 text-2xl font-semibold">Insight Studio</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="font-data min-w-full text-left text-sm">
            <thead className="text-white/60">
              <tr>
                <th className="pb-3 pr-4">Report</th>
                <th className="pb-3 pr-4">Cadence</th>
                <th className="pb-3">Owner</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((row) => (
                <tr key={row.name} className="border-t border-white/10 text-white/85">
                  <td className="py-3 pr-4">{row.name}</td>
                  <td className="py-3 pr-4">{row.cadence}</td>
                  <td className="py-3">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Automation</p>
          <h3 className="mt-2 text-xl font-semibold">Scheduled Publishing</h3>
          <p className="mt-2 text-sm text-white/70">
            Auto dispatch encrypted PDF summaries to leadership cohorts and department deans.
          </p>
        </article>
        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Governance</p>
          <h3 className="mt-2 text-xl font-semibold">Audit Trails</h3>
          <p className="mt-2 text-sm text-white/70">
            Immutable generation logs and stakeholder access history for compliance reporting.
          </p>
        </article>
      </section>
    </ErpShell>
  );
}
