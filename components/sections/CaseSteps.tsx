"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";

export default function CaseSteps({ steps, color, textColor }: { steps: { title: string; detail: string }[]; color: string; textColor: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <ol ref={ref} className="relative space-y-8">
      {/* The line fills as the steps are read */}
      <li aria-hidden="true" role="presentation" className="absolute bottom-6 left-[17px] top-4 w-0.5 bg-gray-800">
        <motion.span className="block h-full w-full origin-top" style={{ background: color, scaleY: reduced ? 1 : scrollYProgress }} />
      </li>
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5">
          <span
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums"
            style={{ color: textColor, borderColor: color, background: "#0D1427" }}
          >
            {i + 1}
          </span>
          <div className="pt-1">
            <h3 className="mb-1 text-lg font-semibold text-white">{step.title}</h3>
            <p className="leading-relaxed text-gray-400">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
