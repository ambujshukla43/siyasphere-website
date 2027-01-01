"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import OfferingGraphic, { type OfferingGraphicName } from "@/components/sections/OfferingGraphic";

const problems: { problem: string; service: string; fix: string; href: string; graphic: OfferingGraphicName }[] = [
  {
    problem: "Leads go to the wrong rep",
    service: "Lead Routing",
    fix: "Clean, scored leads assigned by territory, segment and who has capacity.",
    href: "/solutions/lead-routing",
    graphic: "route",
  },
  {
    problem: "Every team reports a different number",
    service: "RevOps Transformation",
    fix: "One funnel, one set of definitions and clear handoffs between teams.",
    href: "/solutions/revops-consulting",
    graphic: "align",
  },
  {
    problem: "Salesforce is slow and messy",
    service: "Salesforce Consulting",
    fix: "A leaner org, with unused fields gone and manual updates automated.",
    href: "/solutions/salesforce-consulting",
    graphic: "cleanup",
  },
  {
    problem: "Forecasts are guesswork",
    service: "Sales Intelligence",
    fix: "Forecasts built on pipeline data, with early warning on stalled deals.",
    href: "/solutions/sales-analytics-forecasting",
    graphic: "forecast",
  },
  {
    problem: "Reps lose hours to admin",
    service: "AI + Human Workflows",
    fix: "AI handles research and data entry. A person approves what goes out.",
    href: "/solutions/ai-gtm-workflows",
    graphic: "review",
  },
];

export default function SolutionFinder() {
  const [active, setActive] = useState(0);
  const match = problems[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
      <div className="p-5 sm:p-6">
        <p id="finder-label" className="mb-4 text-lg font-semibold text-white">
          What&apos;s getting in your way?
        </p>
        <div role="group" aria-labelledby="finder-label" className="flex flex-wrap gap-2">
          {problems.map((p, i) => (
            <button
              key={p.problem}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`min-h-[44px] rounded-lg border px-4 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6C4] ${
                i === active ? "border-[#7FC6C4] bg-[#7FC6C4]/15 text-white" : "border-gray-700 text-gray-300 hover:border-[#7FC6C4]/60"
              }`}
            >
              {p.problem}
            </button>
          ))}
        </div>
      </div>

      <div className="group border-t border-gray-800 bg-gray-950/60 p-5 sm:p-6" aria-live="polite">
        <motion.div key={active} initial={{ opacity: 0.2, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="grid items-center gap-5 sm:grid-cols-2">
          <OfferingGraphic name={match.graphic} />
          <div>
            <h2 className="text-xl font-bold text-white">{match.service}</h2>
            <p className="mt-2 min-h-[72px] text-gray-400">{match.fix}</p>
            <Link href={match.href} className="mt-3 inline-block font-semibold text-[#7FC6C4] underline decoration-[#7FC6C4]/40 underline-offset-4 hover:text-cyan-400">
              See how we fix it
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
