import { ErpShell } from "../../components/layout/erp-shell";

const admissionPipeline = [
  { stage: "Prospects", count: 712, delta: "+8.2%" },
  { stage: "Applications", count: 486, delta: "+5.4%" },
  { stage: "Offers", count: 241, delta: "+3.1%" },
  { stage: "Confirmed", count: 178, delta: "+2.8%" }
];

const topPrograms = [
  { name: "B.Tech CSE", demand: 96, seatFill: "91%" },
  { name: "B.Sc Data Science", demand: 88, seatFill: "84%" },
  { name: "BBA", demand: 74, seatFill: "79%" }
];

export default function AdmissionsPage() {
  return (
    <ErpShell
      title="Admissions Atelier"
      subtitle="Luxury-grade conversion funnels for every applicant stage."
    >
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        {admissionPipeline.map((metric) => (
          <article key={metric.stage} className="glass rounded-3xl p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-white/60">{metric.stage}</p>
            <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">{metric.count}</p>
            <p className="mt-2 text-sm text-[#C5A059]">{metric.delta}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Program Heatmap</p>
          <h2 className="mt-2 text-2xl font-semibold">Demand Concentration</h2>
          <ul className="mt-5 space-y-4">
            {topPrograms.map((program) => (
              <li key={program.name}>
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span>{program.name}</span>
                  <span>{program.seatFill}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/10">
                  <span className="block h-2 rounded-full bg-[#C5A059]" style={{ width: `${program.demand}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="glass rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Offer Strategy</p>
          <h2 className="mt-2 text-2xl font-semibold">Scholarship Yield Optimizer</h2>
          <p className="mt-3 text-sm text-white/70">
            AI-assisted scholarship calibration balancing seat quality, diversity objectives, and fee realization.
          </p>
          <div className="mt-5 rounded-2xl border border-white/10 p-4 text-sm text-white/80">
            Recommended tranche: 18 merit awards for Data Science with 22 percent fee offset.
          </div>
        </article>
      </section>
    </ErpShell>
  );
}
