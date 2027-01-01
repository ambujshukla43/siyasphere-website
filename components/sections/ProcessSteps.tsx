"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import BuildGraphic, { type BuildStage } from "@/components/sections/BuildGraphic";
import { phases, type Phase } from "@/lib/process";

function PhaseBlock({ phase, index, active, onEnter }: { phase: Phase; index: number; active: boolean; onEnter: (index: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // A phase becomes current when it crosses the middle of the screen.
  const current = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (current) onEnter(index);
  }, [current, index, onEnter]);

  return (
    <li ref={ref} id={phase.id} className="scroll-mt-20 py-10 lg:flex lg:min-h-[calc(100vh-150px)] lg:flex-col lg:justify-center">
      <div className="mb-6 rounded-2xl border border-gray-800 bg-gray-900 p-4 lg:hidden">
        <BuildGraphic stage={index as BuildStage} label={phase.graphic} className="mx-auto h-auto w-full max-w-[360px]" />
      </div>
      <div className={`border-l-2 pl-6 transition-colors duration-500 lg:pl-10 ${active ? "border-[#7FC6C4]" : "border-gray-800"}`}>
        <p className="font-semibold text-[#7FC6C4]">{phase.duration}</p>
        <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-white">{phase.title}</h2>
        <p className="mt-5 max-w-xl text-lg text-gray-400 leading-relaxed">{phase.description}</p>
        <h3 className="mt-7 mb-3 font-semibold text-gray-200">What you get</h3>
        <ul className="grid max-w-xl gap-x-8 sm:grid-cols-2">
          {phase.deliverables.map((item) => (
            <li key={item} className="border-t border-gray-800 py-3 text-gray-400">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const phase = phases[active];

  return (
    <section className="bg-gray-950 py-8 lg:py-0">
      <div className="container-custom">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="hidden lg:block">
            <div className="sticky top-20 flex h-[calc(100vh-150px)] flex-col justify-center">
              <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
                <BuildGraphic stage={active as BuildStage} label={phase.graphic} className="mx-auto h-[min(46vh,400px)] w-full" />
                <div className="mt-6 grid grid-cols-8 gap-1.5" aria-hidden="true">
                  {phases.flatMap((p, i) =>
                    Array.from({ length: p.weeks }, (_, w) => (
                      <span key={`${p.id}-${w}`} className={`h-1.5 rounded-full transition-colors duration-500 ${i <= active ? "bg-[#7FC6C4]" : "bg-gray-700"}`} />
                    )),
                  )}
                </div>
                <p className="mt-4 flex justify-between text-gray-400">
                  <span className="font-semibold text-white">{phase.title}</span>
                  <span>{phase.duration}</span>
                </p>
              </div>
            </div>
          </div>

          <ol>
            {phases.map((p, i) => (
              <PhaseBlock key={p.id} phase={p} index={i} active={i === active} onEnter={setActive} />
            ))}
          </ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="my-12 grid gap-4 rounded-2xl border border-primary-500/20 bg-primary-950/50 p-8 lg:mb-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 lg:col-span-4">After launch</h2>
          <p className="text-lg text-gray-400 lg:col-span-8">
            We stay available for support, tuning and new requirements, because your team and your tools will keep changing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
