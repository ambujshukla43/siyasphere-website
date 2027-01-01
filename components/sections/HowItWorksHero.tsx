"use client";

import { motion } from "framer-motion";
import { phases } from "@/lib/process";

export default function HowItWorksHero() {
  return (
    <section className="py-14 lg:py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950">
      <div className="container-custom">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-100 leading-[1.1] tracking-tight lg:col-span-7">
            From GTM Audit to{" "}
            <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">Launch in 8 Weeks</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 lg:col-span-5">
            Five phases with clear deliverables, so you always know what is being built and what comes next.
          </p>
        </motion.div>

        {/* Eight-week plan: each bar spans the weeks it takes and links to its phase */}
        <nav aria-label="Project phases" className="mt-12 lg:mt-16">
          <div className="hidden grid-cols-8 border-b border-gray-700 pb-3 text-sm text-gray-400 md:grid" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i}>Week {i + 1}</span>
            ))}
          </div>
          <ol className="grid gap-2 md:mt-3 md:grid-cols-8">
            {phases.map((phase, i) => (
              <motion.li
                key={phase.id}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ originX: 0 }}
                className={phase.weeks > 1 ? "md:col-span-4" : ""}
              >
                <a
                  href={`#${phase.id}`}
                  className={`flex min-h-[56px] items-center justify-between gap-3 rounded-lg px-4 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC6C4] ${
                    phase.weeks > 1 ? "bg-[#7FC6C4] text-gray-950 hover:bg-cyan-400" : "bg-[#7FC6C4]/15 text-white hover:bg-[#7FC6C4]/30"
                  }`}
                >
                  {phase.short}
                  <span className="text-sm font-normal md:hidden">{phase.duration}</span>
                </a>
              </motion.li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
