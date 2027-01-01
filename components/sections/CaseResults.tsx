"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import CompareBars from "@/components/sections/CompareBars";
import { caseVisuals } from "@/lib/caseVisuals";

/* Figures come from lib/caseVisuals.ts. Bar widths are to scale within each row. */
const results: {
  slug: string;
  tab: string;
  headline: string;
  client: string;
  story: string;
}[] = [
  {
    slug: "ai-prospecting-engine-seamless-ai-clay",
    tab: "More pipeline",
    headline: "3.2x pipeline in 90 days",
    client: "Series B B2B SaaS, 6 SDRs",
    story: "Reps were building lists by hand and four in ten contacts were bad. We verified and scored every contact before it reached a sequence.",
  },
  {
    slug: "actively-ai-account-prioritization",
    tab: "Higher win rate",
    headline: "Win rate from 14% to 26%",
    client: "Mid-market SaaS, enterprise sales",
    story: "Reps picked from 1,200+ accounts by gut feel. We put daily buying-intent scores in Salesforce, Slack and Marketo, where the team already worked.",
  },
  {
    slug: "salesforce-sdr-custom-object",
    tab: "Faster handoffs",
    headline: "Handoffs from 2 days to under 4 hours",
    client: "Growth-stage B2B SaaS, 8 SDRs",
    story: "Outreach lived in spreadsheets and handoffs were dropped. We built a custom Salesforce object that tracks every touch and reassigns leads left waiting.",
  },
];

export default function CaseResults() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const result = results[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + results.length) % results.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section-padding bg-gray-950">
      <div className="container-custom">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100 mb-4">What Changes When It Works</h2>
            <p className="text-lg text-gray-400">Before and after numbers from client projects.</p>
          </div>
          <div role="tablist" aria-label="Client results" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
            {results.map((r, i) => (
              <button
                key={r.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`result-tab-${i}`}
                aria-selected={i === active}
                aria-controls="result-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6C4] ${
                  i === active ? "text-gray-950" : "text-gray-300 hover:text-white"
                }`}
              >
                {i === active && (
                  <motion.span layoutId="result-tab" className="absolute inset-0 rounded-lg bg-[#7FC6C4]" transition={{ duration: 0.25, ease: "easeOut" }} />
                )}
                <span className="relative">{r.tab}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          role="tabpanel"
          id="result-panel"
          aria-labelledby={`result-tab-${active}`}
          className="rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:p-8 lg:p-12"
        >
          <div key={result.slug} className="grid gap-10 lg:min-h-[330px] lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col items-start lg:col-span-5">
              <h3 className="text-3xl lg:text-4xl font-bold leading-tight text-white">{result.headline}</h3>
              <p className="mt-3 text-sm text-[#7FC6C4]">{result.client}</p>
              <p className="mt-5 text-gray-400 leading-relaxed">{result.story}</p>
              <Link
                href={`/case-studies/${result.slug}`}
                className="mt-6 font-semibold text-[#7FC6C4] underline decoration-[#7FC6C4]/40 underline-offset-4 hover:text-cyan-400 lg:mt-auto"
              >
                Read the case study
              </Link>
            </div>

            <CompareBars key={result.slug} comparisons={caseVisuals[result.slug].comparisons ?? []} className="lg:col-span-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
