"use client";

import { forwardRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import OfferingGraphic from "@/components/sections/OfferingGraphic";
import { caseStudies, CATEGORIES, getCategoryColors, type CaseStudy } from "@/lib/caseStudies";
import { caseVisuals } from "@/lib/caseVisuals";

/* AnimatePresence measures each card through this ref when the filter changes. */
const CaseStudyCard = forwardRef<HTMLElement, { cs: CaseStudy; index: number }>(function CaseStudyCard({ cs, index }, ref) {
  const { color, text } = getCategoryColors(cs.category);

  return (
    <motion.article
      ref={ref}
      layout="position"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.42, delay: (index % 2) * 0.07 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] transition-colors hover:border-white/25"
      style={{ background: "#0D1427", "--accent": color } as CSSProperties}
    >
      <div className="px-4 py-8" style={{ background: `${color}0C` }}>
        <OfferingGraphic name={caseVisuals[cs.slug]?.graphic ?? "integrate"} />
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <p className="text-4xl font-bold leading-none tracking-tight" style={{ color: text }}>{cs.keyMetric}</p>
        <p className="mt-2 text-gray-300">{cs.keyMetricLabel}</p>

        <h2 className="mb-2 mt-6 text-xl font-bold leading-snug text-white">
          {/* The link covers the whole card */}
          <Link href={`/case-studies/${cs.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#00D4FF]">
            {cs.cardTitle}
          </Link>
        </h2>
        <p className="mb-6 leading-relaxed text-gray-400">{cs.cardSummary}</p>

        <p className="mt-auto border-t border-white/[0.07] pt-4 text-sm text-gray-400">
          <span className="font-semibold" style={{ color: text }}>{cs.category}</span> with {cs.tools.slice(0, 3).join(", ")}
        </p>
      </div>
    </motion.article>
  );
});

export default function UseCases() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? caseStudies : caseStudies.filter((cs) => cs.category === activeFilter);

  return (
    <section className="py-16 lg:py-20" style={{ background: "#080D1A" }}>
      <div className="container-custom">
        <div role="group" aria-label="Filter case studies by category" className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = cat === activeFilter;
            const { color, text } = getCategoryColors(cat);
            const count = cat === "All" ? caseStudies.length : caseStudies.filter((cs) => cs.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(cat)}
                className={`min-h-[44px] rounded-lg border px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF] ${active ? "" : "border-white/10 text-gray-300 hover:border-white/30"}`}
                style={active ? { background: `${color}1A`, borderColor: color, color: text } : undefined}
              >
                {cat} <span className="font-normal tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((cs, i) => (
              <CaseStudyCard key={cs.slug} cs={cs} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
