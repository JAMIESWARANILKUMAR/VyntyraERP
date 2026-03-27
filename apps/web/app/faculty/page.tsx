import { ErpShell } from "../../components/layout/erp-shell";

const facultyKpis = [
  { label: "Active Faculty", value: "248" },
  { label: "Avg Course Load", value: "3.4" },
  { label: "Research Grants", value: "Rs 2.8Cr" }
];

const allocation = [
  { name: "Computer Science", utilization: 84 },
  { name: "Management", utilization: 72 },
  { name: "Data Science", utilization: 91 }
];

export default function FacultyPage() {
  return (
    <ErpShell title="Faculty Atelier" subtitle="Workload orchestration and excellence performance in one view.">
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {facultyKpis.map((kpi) => (
          <article key={kpi.label} className="glass rounded-3xl p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">{kpi.label}</p>
            <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">{kpi.value}</p>
          </article>
        ))}
      </section>

      <article className="glass rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-white/60">Department Utilization</p>
        <h2 className="mt-2 text-2xl font-semibold">Teaching Capacity Balancer</h2>
        <ul className="mt-5 space-y-4">
          {allocation.map((dept) => (
            <li key={dept.name}>
              <div className="flex items-center justify-between text-sm text-white/80">
                <span>{dept.name}</span>
                <span>{dept.utilization}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <span className="block h-2 rounded-full bg-[#C5A059]" style={{ width: `${dept.utilization}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </article>
    </ErpShell>
  );
}
