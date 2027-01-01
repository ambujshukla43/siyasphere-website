"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Box } from "@/components/ui/iso";
import { caseStudies, getCategoryColors } from "@/lib/caseStudies";

const COLUMNS = 5;
const PITCH = 1.5;

/* One tile per case study, drawn back to front so nearer tiles overlap the ones behind. */
const tiles = caseStudies
  .map((cs, index) => ({ cs, index, x: (index % COLUMNS) * PITCH, y: Math.floor(index / COLUMNS) * PITCH }))
  .sort((a, b) => a.x + a.y - (b.x + b.y));

const arrow = "flex h-11 w-11 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition-colors hover:border-[#00D4FF] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]";

export default function CaseStudiesHero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);

  // Steps through the projects until the visitor picks one.
  useEffect(() => {
    if (!inView || reduced || !touring) return;
    const timer = setTimeout(() => setActive((active + 1) % caseStudies.length), 3200);
    return () => clearTimeout(timer);
  }, [active, inView, reduced, touring]);

  const select = (index: number) => {
    setTouring(false);
    setActive((index + caseStudies.length) % caseStudies.length);
  };

  const cs = caseStudies[active];
  const { text } = getCategoryColors(cs.category);

  return (
    <section className="py-14 lg:py-20" style={{ background: "#0A0F1E" }}>
      <div className="container-custom">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Real Results, <span className="whitespace-nowrap" style={{ color: "#00D4FF" }}>Real Revenue</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed">
              {caseStudies.length} projects where B2B teams fixed broken GTM systems. Each one shows the problem, what we built and what changed.
            </p>
          </div>

          <div ref={ref} className="rounded-2xl border p-5 sm:p-6" style={{ background: "#0D1427", borderColor: "rgba(255,255,255,0.07)" }}>
            {/* Mouse and touch shortcut. Keyboard users have the arrows below and the full list. */}
            <svg viewBox="-180 -76 480 322" className="iso mx-auto h-auto w-full max-w-[520px]" aria-hidden="true">
              {tiles.map(({ cs: item, index, x, y }) => (
                <g
                  key={item.slug}
                  className={`iso-stage case-tile${index === active ? " is-active" : ""}`}
                  style={{ "--accent": getCategoryColors(item.category).color } as CSSProperties}
                  onPointerEnter={(e) => e.pointerType === "mouse" && select(index)}
                  onClick={() => select(index)}
                >
                  <g className="iso-lift">
                    <Box x={x} y={y} z={0} w={1.25} d={1.25} h={0.35} />
                  </g>
                </g>
              ))}
            </svg>

            <div className="mt-5 flex items-end justify-between gap-4 border-t border-gray-800 pt-5">
              <motion.div key={cs.slug} initial={{ opacity: 0.2, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="min-h-[132px] min-w-0">
                <p className="text-sm text-gray-400">{cs.category}</p>
                <p className="mt-1 text-3xl font-bold tracking-tight" style={{ color: text }}>{cs.keyMetric}</p>
                <p className="text-gray-300">{cs.keyMetricLabel}</p>
                <Link href={`/case-studies/${cs.slug}`} className="mt-3 inline-block font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  Read the case study
                </Link>
              </motion.div>
              <div className="flex flex-shrink-0 gap-2">
                <button type="button" aria-label="Previous case study" onClick={() => select(active - 1)} className={arrow}>
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5l-5 5 5 5" /></svg>
                </button>
                <button type="button" aria-label="Next case study" onClick={() => select(active + 1)} className={arrow}>
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 5l5 5-5 5" /></svg>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
