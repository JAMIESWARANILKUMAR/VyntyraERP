import { notFound } from "next/navigation";
import { ErpShell } from "../../../components/layout/erp-shell";
import { StudentTopbar } from "../../../components/student/student-topbar";
import {
  fetchStudentModule,
  type StudentDashboardModulePayload
} from "../../../lib/student-dashboard-api";
import {
  extraStudentFeatures,
  getStudentDashboardOption,
  studentDashboardOptions
} from "../../../lib/student-dashboard";

interface StudentModulePageProps {
  params: Promise<{ slug: string }>;
}

const checklist = [
  "View current status and latest updates",
  "Raise requests with workflow tracking",
  "Download official documents and receipts",
  "Review AI alerts for proactive action"
];

function currency(value: number): string {
  return `Rs ${value.toLocaleString("en-IN")}`;
}

function statusTone(status: "healthy" | "attention" | "warning"): string {
  if (status === "healthy") {
    return "text-[#14b8a6] border-[#14b8a6]/40 bg-gradient-to-r from-[#14b8a6]/10 to-[#0d7377]/10";
  }

  if (status === "attention") {
    return "text-[#fde047] border-[#fde047]/40 bg-gradient-to-r from-[#fde047]/10 to-[#fbbf24]/10";
  }

  return "text-[#f87171] border-[#f87171]/40 bg-gradient-to-r from-[#f87171]/10 to-[#ef4444]/10";
}

function renderSectionHeader(title: string) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="h-2 w-1.5 rounded-full bg-gradient-to-b from-[#14b8a6] via-[#ea6b15] to-transparent animate-glow-pulse" />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">{title}</p>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}

function renderDetails(modulePayload: StudentDashboardModulePayload | null) {
  if (!modulePayload) {
    return null;
  }

  if (modulePayload.details.type === "student-info") {
    return (
      <section className="space-y-6">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {/* Profile Card */}
          <div className="glass-elevated rounded-2xl p-7 transition-all duration-500 hover:shadow-2xl hover:border-[#14b8a6]/30 animate-slide-up group">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#14b8a6]/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="relative mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#14b8a6] to-[#0d7377] shadow-lg animate-float" />
              {renderSectionHeader("Personal Profile")}
            </div>
            <ul className="relative space-y-4">
              {modulePayload.details.profile.map((item, idx) => (
                <li key={item.label} className="group/item" style={{ animationDelay: `${idx * 50}ms` }}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40 group-hover/item:text-white/60 transition">{item.label}</p>
                  <p className="mt-2 text-sm font-semibold text-white/90 group-hover/item:text-[#14b8a6] transition duration-300">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Card */}
          <div className="glass-elevated rounded-2xl p-7 transition-all duration-500 hover:shadow-2xl hover:border-[#ea6b15]/30 animate-slide-up group" style={{ animationDelay: '50ms' }}>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ea6b15]/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="relative mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#ea6b15] to-[#d97706] shadow-lg animate-float" style={{ animationDuration: '4.5s' }} />
              {renderSectionHeader("Contact Information")}
            </div>
            <ul className="relative space-y-4">
              {modulePayload.details.contact.map((item, idx) => (
                <li key={item.label} className="group/item" style={{ animationDelay: `${idx * 50}ms` }}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40 group-hover/item:text-white/60 transition">{item.label}</p>
                  <p className="mt-2 text-sm font-semibold text-white/90 group-hover/item:text-[#ea6b15] transition duration-300">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Standing Card */}
          <div className="glass-elevated rounded-2xl p-7 transition-all duration-500 hover:shadow-2xl hover:border-[#6366f1]/30 animate-slide-up group" style={{ animationDelay: '100ms' }}>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#6366f1]/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="relative mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366f1] to-[#4f46e5] shadow-lg animate-float" style={{ animationDuration: '5s' }} />
              {renderSectionHeader("Academic Standing")}
            </div>
            <ul className="relative space-y-4">
              {modulePayload.details.academics.map((item, idx) => (
                <li key={item.label} className="group/item" style={{ animationDelay: `${idx * 50}ms` }}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40 group-hover/item:text-white/60 transition">{item.label}</p>
                  <p className="mt-2 text-sm font-semibold text-white/90 group-hover/item:text-[#6366f1] transition duration-300">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  if (modulePayload.details.type === "attendance") {
    return (
      <section className="space-y-6">
        {/* Attendance Overview Cards */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* Day Wise */}
          <div className="glass-elevated rounded-2xl p-6">
            {renderSectionHeader("Daily Attendance Pattern")}
            <div className="space-y-4">
              {modulePayload.details.dayWise.map((item) => (
                <div key={item.day} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-white">{item.day}</span>
                    <span className="text-xs font-bold text-[#14b8a6]">{item.percent}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#0d7377] transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#14b8a6]/50"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly */}
          <div className="glass-elevated rounded-2xl p-6">
            {renderSectionHeader("Weekly Breakdown")}
            <div className="space-y-3">
              {modulePayload.details.weekly.map((item) => (
                <div key={item.week} className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 transition hover:bg-white/10">
                  <span className="text-sm text-white/80">{item.week}</span>
                  <span className="font-bold text-[#14b8a6]">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subject Wise Table */}
        <div className="glass-elevated rounded-2xl p-6 overflow-hidden">
          {renderSectionHeader("Subject Wise Analysis")}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-white/60">Subject</th>
                  <th className="pb-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-white/60">Attended</th>
                  <th className="pb-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-white/60">Total</th>
                  <th className="pb-3 text-xs font-bold uppercase tracking-[0.12em] text-white/60">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {modulePayload.details.subjectWise.map((item, idx) => (
                  <tr key={item.subject} className={`border-b border-white/5 transition hover:bg-white/5 ${idx % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                    <td className="py-3 pr-4 font-medium text-white">{item.subject}</td>
                    <td className="py-3 pr-4 text-white/80">{item.attended}</td>
                    <td className="py-3 pr-4 text-white/80">{item.total}</td>
                    <td className="py-3"><span className={`inline-flex rounded-full px-2 py-1 text-[11px] font-bold ${item.percent >= 75 ? "bg-[#14b8a6]/20 text-[#14b8a6]" : "bg-[#fde047]/20 text-[#fde047]"}`}>{item.percent}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly, Semester, Academic Year */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="glass-elevated rounded-2xl p-6">
            {renderSectionHeader("Monthly Overview")}
            <div className="space-y-2">
              {modulePayload.details.monthly.map((item) => (
                <div key={item.month} className="rounded-lg bg-white/5 px-3 py-2.5 flex items-center justify-between hover:bg-white/10 transition">
                  <span className="text-sm text-white/80">{item.month}</span>
                  <span className="font-bold text-[#14b8a6]">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-elevated rounded-2xl p-6">
            {renderSectionHeader("Semester Metrics")}
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/50">Current</p>
                <p className="mt-2 text-2xl font-bold text-[#14b8a6]">{modulePayload.details.semester.current}%</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/50">Previous</p>
                <p className="mt-2 text-2xl font-bold text-white/80">{modulePayload.details.semester.previous}%</p>
              </div>
            </div>
          </div>

          <div className="glass-elevated rounded-2xl p-6">
            {renderSectionHeader("Academic Year History")}
            <div className="space-y-2">
              {modulePayload.details.academicYear.map((item) => (
                <div key={item.year} className="rounded-lg bg-white/5 px-3 py-2.5 flex items-center justify-between hover:bg-white/10 transition">
                  <span className="text-sm text-white/80">{item.year}</span>
                  <span className="font-bold text-white">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (modulePayload.details.type === "financials") {
    return (
      <section className="space-y-6">
        {/* Financial Summary Table */}
        <div className="glass-elevated rounded-2xl p-6 overflow-hidden">
          {renderSectionHeader("Year Wise Financial Summary")}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  {["Year", "Total Fee", "Paid", "Outstanding", "Fines", "Other", "Bus", "Hostel", "Placement", "Exam"].map((header) => (
                    <th key={header} className="pb-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-white/60">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modulePayload.details.yearly.map((row, idx) => (
                  <tr key={row.academicYear} className={`border-b border-white/5 transition hover:bg-white/5 ${idx % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                    <td className="py-3 pr-4 font-medium text-white">{row.academicYear}</td>
                    <td className="py-3 pr-4 text-[#14b8a6] font-semibold">{currency(row.totalFee)}</td>
                    <td className="py-3 pr-4 text-green-400">{currency(row.paidFee)}</td>
                    <td className="py-3 pr-4 text-[#fde047]">{currency(row.toBePaidFee)}</td>
                    <td className="py-3 pr-4 text-white/80">{currency(row.fines)}</td>
                    <td className="py-3 pr-4 text-white/80">{currency(row.otherFee)}</td>
                    <td className="py-3 pr-4 text-white/80">{currency(row.busFee)}</td>
                    <td className="py-3 pr-4 text-white/80">{currency(row.hostelFee)}</td>
                    <td className="py-3 pr-4 text-white/80">{currency(row.placementFee)}</td>
                    <td className="py-3 text-white/80">{currency(row.examFee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Items Grid */}
        <div className="glass-elevated rounded-2xl p-6">
          {renderSectionHeader("Payment Summary Cards")}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            {modulePayload.details.paymentItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] px-4 py-5 transition hover:border-[#14b8a6]/40 hover:bg-gradient-to-br hover:from-[#14b8a6]/10 hover:to-[#0d7377]/5"
              >
                <p className="text-sm font-semibold text-white group-hover:text-[#14b8a6] transition">{item.title}</p>
                <p className="mt-2 text-lg font-bold text-[#14b8a6]">{currency(item.amount)}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-white/50 group-hover:text-white/70 transition">View details</p>
              </a>
            ))}
          </div>
        </div>

        {/* Detailed Payment Information */}
        <div className="glass-elevated rounded-2xl p-6">
          {renderSectionHeader("Transaction Details")}
          <div className="space-y-4">
            {modulePayload.details.paymentItems.map((item) => (
              <div
                id={item.id}
                key={item.id}
                className="group rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 transition hover:border-white/20 hover:bg-gradient-to-br hover:from-white/[0.12] hover:to-white/[0.04]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-white">{item.title}</p>
                    <p className="mt-2 text-sm text-white/70 max-w-2xl">{item.description}</p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap ${
                      item.status === "paid"
                        ? "border-[#14b8a6]/40 bg-[#14b8a6]/10 text-[#14b8a6]"
                        : "border-[#fde047]/40 bg-[#fde047]/10 text-[#fde047]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">Amount</p>
                    <p className="mt-1.5 text-lg font-bold text-white">{currency(item.amount)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">Due Date</p>
                    <p className="mt-1.5 text-sm text-white/80">{item.dueDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <div className="glass-elevated rounded-2xl p-6">
        {renderSectionHeader("Key Highlights")}
        <ul className="space-y-2">
          {modulePayload.details.highlights.map((item) => (
            <li key={item} className="group rounded-lg bg-white/5 px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition">
              ✓ {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-elevated rounded-2xl p-6">
        {renderSectionHeader("Operational Status")}
        <div className="space-y-3">
          {modulePayload.details.records.map((item) => (
            <div key={item.label} className="group rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 transition hover:bg-white/10">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">{item.label}</span>
                <span className={`rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${statusTone(item.status)}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-white/70">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function generateStaticParams() {
  return [...studentDashboardOptions, ...extraStudentFeatures].map((option) => ({
    slug: option.slug
  }));
}

export default async function StudentModulePage({ params }: StudentModulePageProps) {
  const { slug } = await params;
  const option = getStudentDashboardOption(slug);
  const modulePayload = await fetchStudentModule(slug);

  if (!option) {
    notFound();
  }

  return (
    <ErpShell title={option.title} subtitle="International Student Experience Module">
      <StudentTopbar
        studentName={modulePayload?.student.fullName ?? "Student"}
        notificationCount={modulePayload?.status === "warning" ? 1 : 0}
      />

      <article className="glass-elevated rounded-2xl border border-white/15 p-8">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Module Overview</p>
            <h2 className="mt-3 text-4xl font-bold text-white">{modulePayload?.title ?? option.title}</h2>
          </div>
        </div>
        
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/70">{modulePayload?.description ?? option.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <div className={`rounded-lg border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] ${statusTone(modulePayload?.status ?? "healthy")}`}>
            Status: {modulePayload?.status ?? "healthy"}
          </div>
          <div className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/80">
            Last Updated: {modulePayload ? new Date(modulePayload.lastUpdated).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—"}
          </div>
          <div className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/80">
            Student: {modulePayload?.student.fullName ?? "—"}
          </div>
        </div>
      </article>

      {renderDetails(modulePayload)}

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="glass-elevated rounded-2xl p-6">
          {renderSectionHeader("Recommended Actions")}
          <ul className="space-y-3">
            {(modulePayload?.actions ?? checklist).map((item, idx) => (
              <li key={item} className="group flex gap-3 rounded-lg bg-gradient-to-r from-white/5 to-transparent px-4 py-3 transition hover:from-white/10">
                <span className="mt-0.5 text-xs font-bold text-[#14b8a6]">{idx + 1}</span>
                <span className="text-sm text-white/80 group-hover:text-white transition">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-elevated rounded-2xl p-6">
          {renderSectionHeader("Performance Metrics")}
          <div className="space-y-3">
            {(modulePayload?.kpis ?? []).length > 0 ? (
              (modulePayload?.kpis ?? []).map((kpi) => (
                <div key={kpi.label} className="flex items-center justify-between rounded-lg bg-gradient-to-r from-white/5 to-transparent px-4 py-3 hover:from-white/10 transition">
                  <span className="text-sm text-white/80">{kpi.label}</span>
                  <span className="text-lg font-bold text-[#14b8a6]">{kpi.value}</span>
                </div>
              ))
            ) : (
              <p className="rounded-lg bg-white/5 px-4 py-3 text-sm text-white/60">No KPI data available</p>
            )}
          </div>
        </div>
      </section>
    </ErpShell>
  );
}
