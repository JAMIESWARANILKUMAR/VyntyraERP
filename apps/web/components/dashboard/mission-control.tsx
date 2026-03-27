"use client";

import { motion } from "framer-motion";
import { missionMetrics } from "../../lib/data";

const metricCards = [
  { label: "Enrollment Today", value: missionMetrics.enrollmentToday.toLocaleString() },
  { label: "Revenue Today", value: `Rs ${missionMetrics.revenueToday.toLocaleString()}` },
  { label: "Pending Fees", value: `Rs ${missionMetrics.pendingFees.toLocaleString()}` },
  { label: "Retention", value: `${missionMetrics.retentionRate}%` }
];

export function MissionControl() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metricCards.map((card, index) => (
        <motion.article
          key={card.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.07, duration: 0.3 }}
          className="glass rounded-2xl p-5"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/70">{card.label}</p>
          <p className="mt-3 text-3xl font-semibold text-[#F4E6C8]">{card.value}</p>
        </motion.article>
      ))}
    </section>
  );
}
