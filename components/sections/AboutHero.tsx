"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import BuildGraphic from "@/components/sections/BuildGraphic";

const views = [
  { label: "Before", stage: 0, caption: "Good tools that don't talk to each other", alt: "Four separate tools, out of line and not connected" },
  { label: "After", stage: 4, caption: "One system, with data moving through it", alt: "The same four tools lined up and connected, with data moving between them" },
] as const;

export default function AboutHero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const touched = useRef(false);
  const [view, setView] = useState(0);

  // Plays the change once on arrival, unless the visitor has already used the switch.
  useEffect(() => {
    if (!inView || reduced) return;
    const timer = setTimeout(() => {
      if (!touched.current) setView(1);
    }, 1600);
    return () => clearTimeout(timer);
  }, [inView, reduced]);

  return (
    <section className="py-14 lg:py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950">
      <div className="container-custom">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-100 leading-[1.1] tracking-tight mb-6">
              Built by Operators,{" "}
              <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">for Operators</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed">
              SiyaSphere fixes broken go-to-market systems. Most companies already own good tools. We make them work together.
            </p>
          </div>

          <div ref={ref} className="rounded-2xl border border-gray-800 bg-gray-900/70 p-6">
            <BuildGraphic stage={views[view].stage} label={views[view].alt} className="mx-auto h-auto w-full max-w-[460px]" />
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-gray-300" aria-live="polite">{views[view].caption}</p>
              <div role="group" aria-label="Compare before and after" className="flex flex-shrink-0 self-start rounded-lg bg-gray-950 p-1">
                {views.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    aria-pressed={view === i}
                    onClick={() => {
                      touched.current = true;
                      setView(i);
                    }}
                    className={`min-h-[44px] rounded-md px-5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7FC6C4] ${
                      view === i ? "bg-[#7FC6C4] text-gray-950" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
