"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Box, project, systemShapes, type Point } from "@/components/ui/iso";

/* Figures come from the "ai-prospecting-engine-seamless-ai-clay" case study. */
const stages = [
  {
    name: "Find",
    text: "Saved searches built from your ideal customer profile replace lists made by hand.",
    result: "15–20 hrs → 2–3 hrs",
    label: "List building per rep, per week",
  },
  {
    name: "Verify",
    text: "Each contact is checked against two data sources, then an email verifier. Failures are dropped.",
    result: "61% → 91%",
    label: "Valid contacts",
  },
  {
    name: "Score",
    text: "Five simple inputs rank every account, so reps can see why it is worth their time.",
    result: "14 inputs → 5",
    label: "A score the team could explain",
  },
  {
    name: "Route",
    text: "Verified, ranked records sync to Salesforce and the right outreach sequence.",
    result: "~70 → ~140",
    label: "New accounts per rep, per month",
  },
  {
    name: "Pipeline",
    text: "The same six reps, one quarter later, at a Series B SaaS company.",
    result: "$410K → $1.31M",
    label: "SDR-sourced pipeline",
  },
];

const layouts: Record<"wide" | "tall", Point[]> = {
  wide: [[0, 0], [3.7, 0], [3.7, -3.7], [7.4, -3.7], [7.4, -7.4]],
  tall: [[0, 0], [4.5, 0], [4.5, 4.5], [9, 4.5], [9, 9]],
};

function Drawing({
  layout,
  active,
  progress,
  onSelect,
  className,
}: {
  layout: "wide" | "tall";
  active: number;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
  className: string;
}) {
  const grid = layouts[layout];
  const centres = grid.map(([x, y]) => project(x, y));
  const xs = centres.map((p) => p[0]);
  const ys = centres.map((p) => p[1]);
  const cx = useTransform(progress, [0, 1, 2, 3, 4], xs);
  const cy = useTransform(progress, [0, 1, 2, 3, 4], ys);
  const left = Math.min(...xs) - 86;
  const top = Math.min(...ys) - 122;
  const width = Math.max(...xs) + 86 - left;
  const height = Math.max(...ys) + 84 - top;

  return (
    <svg
      viewBox={[left, top, width, height].map((n) => n.toFixed(1)).join(" ")}
      className={`iso ${className}`}
      role="group"
      aria-label="How a lead moves through a connected go-to-market system"
    >
      <path className="iso-route" d={`M${centres.map((p) => p.map((n) => n.toFixed(1)).join()).join("L")}`} />
      <motion.circle r={13} cx={cx} cy={cy} fill="#22d3ee" opacity={0.22} />
      <motion.circle r={6} cx={cx} cy={cy} fill="#22d3ee" />
      {grid.map(([x, y], i) => {
        const [px, py] = centres[i];
        return (
          <g
            key={stages[i].name}
            className={`iso-stage${active === i ? " is-active" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={`${stages[i].name}: ${stages[i].label}`}
            aria-pressed={active === i}
            onPointerEnter={(e) => e.pointerType === "mouse" && onSelect(i)}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(i);
              }
            }}
          >
            <rect className="iso-hit" x={(px - 80).toFixed(1)} y={(py - 114).toFixed(1)} width={160} height={192} rx={10} />
            <Box x={x} y={y} z={0} w={1.9} d={1.9} h={0.1} />
            <g className="iso-lift">{systemShapes[i](x, y)}</g>
            <text x={px.toFixed(1)} y={(py + 70).toFixed(1)}>
              {stages[i].name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const REST = 2800;
const REST_AFTER_SELECT = 7000;

export default function GTMSystemGraphic() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const [active, setActive] = useState(0);
  const selected = useRef(false);

  // The lead rests at each stage, then travels to the next one. It only runs while on screen.
  useEffect(() => {
    if (!inView || reduced) return;
    let travel: { stop: () => void } | undefined;
    const timer = setTimeout(
      () => {
        selected.current = false;
        if (active === stages.length - 1) {
          progress.set(0);
          setActive(0);
          return;
        }
        travel = animate(progress, active + 1, {
          duration: 1.1,
          ease: "easeInOut",
          onComplete: () => setActive(active + 1),
        });
      },
      selected.current ? REST_AFTER_SELECT : REST,
    );
    return () => {
      clearTimeout(timer);
      travel?.stop();
    };
  }, [active, inView, reduced, progress]);

  const select = (index: number) => {
    selected.current = true;
    progress.stop();
    progress.set(index);
    setActive(index);
  };

  const stage = stages[active];

  return (
    <div ref={ref}>
      <Drawing layout="wide" active={active} progress={progress} onSelect={select} className="hidden lg:block w-full h-[clamp(300px,calc(100vh-520px),460px)]" />
      <Drawing layout="tall" active={active} progress={progress} onSelect={select} className="lg:hidden w-full max-w-[400px] h-auto mx-auto" />

      <div className="mt-4 grid min-h-[176px] content-start gap-2 border-t border-[#7FC6C4]/25 pt-5 lg:min-h-[84px] lg:grid-cols-12 lg:items-center lg:gap-8">
        <p className="text-xl font-semibold text-white lg:col-span-2">{stage.name}</p>
        <p className="text-gray-400 lg:col-span-5">{stage.text}</p>
        <motion.div
          key={active}
          initial={{ opacity: 0.2, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <p className="text-2xl font-bold tracking-tight text-[#7FC6C4] tabular-nums">{stage.result}</p>
          <p className="text-sm text-gray-400">{stage.label}</p>
        </motion.div>
      </div>
    </div>
  );
}
