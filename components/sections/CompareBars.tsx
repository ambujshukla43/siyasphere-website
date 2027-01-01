"use client";

import { motion } from "framer-motion";
import type { Comparison, Funnel } from "@/lib/caseVisuals";

/* `accent` colours the "after" bar. Without it the bar uses the brand gradient. */
function Bar({ value, share, strong, delay, accent }: { value: string; share: number; strong?: boolean; delay: number; accent?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-9 flex-1">
        <div className="h-full" style={{ width: `${Math.max(share, 0.6)}%` }}>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
            className={`h-full origin-left rounded-md ${strong ? "bg-gradient-to-r from-[#7FC6C4] to-cyan-400" : "bg-gray-700"}`}
            style={strong && accent ? { background: accent } : undefined}
          />
        </div>
      </div>
      <span className={`w-20 flex-shrink-0 text-right tabular-nums ${strong ? "text-xl font-bold text-white" : "text-gray-400"}`}>{value}</span>
    </div>
  );
}

export default function CompareBars({ comparisons, accent, className = "" }: { comparisons: Comparison[]; accent?: string; className?: string }) {
  return (
    <dl className={`flex flex-col justify-center gap-8 ${className}`}>
      {comparisons.map((c, i) => {
        const max = Math.max(c.from, c.to);
        return (
          <div key={c.label}>
            <dt className="mb-3 text-gray-300">{c.label}</dt>
            <dd className="space-y-2">
              <Bar value={c.before} share={(c.from / max) * 100} delay={i * 0.1} />
              <Bar value={c.after} share={(c.to / max) * 100} strong delay={i * 0.1 + 0.15} accent={accent} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export function FunnelBars({ funnel, accent }: { funnel: Funnel; accent?: string }) {
  return (
    <dl className="space-y-5">
      {funnel.map((f, i) => (
        <div key={f.label}>
          <dt className="mb-2 text-gray-300">{f.label}</dt>
          <dd>
            <Bar value={f.value} share={(f.amount / funnel[0].amount) * 100} strong delay={i * 0.15} accent={accent} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
