import { ErpShell } from "../../components/layout/erp-shell";

const invoices = [
  { student: "Aarya Mehta", amount: "Rs 126,000", status: "Paid", due: "Apr 08" },
  { student: "Ishan Rao", amount: "Rs 118,500", status: "Pending", due: "Apr 11" },
  { student: "Fatima Qureshi", amount: "Rs 132,200", status: "Overdue", due: "Mar 24" }
];

export default function FeesPage() {
  return (
    <ErpShell title="Fee Treasury" subtitle="Revenue precision with premium financial operations visibility.">
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Collected Today</p>
          <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">Rs 3.21L</p>
        </article>
        <article className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Outstanding</p>
          <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">Rs 8.74L</p>
        </article>
        <article className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Collection Efficiency</p>
          <p className="mt-2 text-3xl font-semibold text-[#F4E6C8]">91.4%</p>
        </article>
      </section>

      <article className="glass rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-white/60">Smart Ledger</p>
        <h2 className="mt-2 text-2xl font-semibold">Fee Collection Queue</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="font-data min-w-full text-left text-sm">
            <thead className="text-white/60">
              <tr>
                <th className="pb-3 pr-4">Student</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((row) => (
                <tr key={row.student} className="border-t border-white/10 text-white/85">
                  <td className="py-3 pr-4">{row.student}</td>
                  <td className="py-3 pr-4">{row.amount}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full border border-white/20 px-2 py-1 text-xs">{row.status}</span>
                  </td>
                  <td className="py-3">{row.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </ErpShell>
  );
}
