"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type OfferingGraphicName = "integrate" | "route" | "analyse" | "automate" | "enrich" | "migrate" | "align" | "cleanup" | "forecast" | "dashboard" | "review" | "rank" | "revive" | "launch" | "leak" | "filter" | "people";

/* A parent can set --accent to recolour a graphic, as the case study categories do. */
const TEAL = "var(--accent, #7FC6C4)";
const TINT = "color-mix(in srgb, var(--accent, #7FC6C4) 15%, #0b1824)";
const LINE = "#374151";
const FILL = "#1f2937";
const view = { once: true, amount: 0.6 } as const;

const grow = (delay: number) => ({
  initial: { scaleY: 0 },
  whileInView: { scaleY: 1 },
  viewport: view,
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const widen = (delay: number) => ({
  initial: { scaleX: 0 },
  whileInView: { scaleX: 1 },
  viewport: view,
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const satellites = [[40, 22], [40, 88], [140, 12], [140, 98], [240, 22], [240, 88]];
const bars = [26, 38, 34, 52, 60, 78];
const fields = [150, 104, 128, 84];

const graphics: Record<OfferingGraphicName, ReactNode> = {
  // Tools feeding one hub
  integrate: (
    <>
      {satellites.map(([x, y]) => (
        <path key={`${x}-${y}`} className="flow" d={`M${x} ${y}L140 55`} stroke={TEAL} strokeOpacity={0.7} strokeWidth={1.5} />
      ))}
      {satellites.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 11} y={y - 11} width={22} height={22} rx={6} fill={FILL} stroke="#4b5563" />
      ))}
      <rect x={118} y={33} width={44} height={44} rx={12} fill={TEAL} />
      <path d="M130 55h20M140 45v20" stroke="#0b1824" strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
  // One lead, three possible owners, one chosen
  route: (
    <>
      <path d="M46 55C130 55 130 18 220 18" stroke={LINE} strokeWidth={1.5} />
      <path d="M46 55C130 55 130 92 220 92" stroke={LINE} strokeWidth={1.5} />
      <path className="flow" d="M46 55H220" stroke={TEAL} strokeWidth={2} />
      <circle cx={40} cy={55} r={10} fill={TEAL} />
      {[18, 55, 92].map((y) => (
        <g key={y}>
          <rect x={220} y={y - 13} width={50} height={26} rx={7} fill={y === 55 ? TEAL : FILL} stroke={y === 55 ? TEAL : "#4b5563"} />
          <path d={`M232 ${y}h26`} stroke={y === 55 ? "#0b1824" : "#6b7280"} strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
  // Funnel numbers becoming a trend
  analyse: (
    <>
      <path d="M20 100H260" stroke={LINE} strokeWidth={1.5} />
      {bars.map((h, i) => (
        <motion.rect key={i} {...grow(i * 0.06)} style={{ originY: 1 }} x={30 + i * 39} y={100 - h} width={24} height={h} rx={4} fill={i === 5 ? TEAL : FILL} stroke={i === 5 ? TEAL : "#4b5563"} />
      ))}
      <motion.path
        d="M42 62L81 50L120 54L159 36L198 28L237 10"
        stroke="#22d3ee"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={view}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
      />
    </>
  ),
  // Steps completing in order
  automate: (
    <>
      <path className="flow" d="M30 55H250" stroke={TEAL} strokeOpacity={0.7} strokeWidth={1.5} />
      {[24, 112, 200].map((x, i) => (
        <g key={x}>
          <rect x={x} y={27} width={56} height={56} rx={12} fill={FILL} stroke={TEAL} strokeOpacity={0.6} />
          <motion.path
            d={`M${x + 17} 56l8 8 15-17`}
            stroke={TEAL}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={view}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.25, ease: "easeOut" }}
          />
        </g>
      ))}
    </>
  ),
  // A thin record filling in
  enrich: (
    <>
      <rect x={28} y={6} width={224} height={98} rx={12} fill="none" stroke="#4b5563" />
      <circle cx={58} cy={36} r={13} fill={TEAL} />
      <path d="M44 76c2-13 26-13 28 0" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" />
      {fields.map((w, i) => (
        <g key={i}>
          <rect x={88} y={20 + i * 20} width={150} height={9} rx={4.5} fill={FILL} />
          <motion.rect {...widen(0.15 + i * 0.12)} style={{ originX: 0 }} x={88} y={20 + i * 20} width={w} height={9} rx={4.5} fill={TEAL} fillOpacity={1 - i * 0.15} />
        </g>
      ))}
    </>
  ),
  // Records moving from the old system to the new one
  migrate: (
    <>
      {[35, 55, 75].map((y) => (
        <path key={y} className="flow" d={`M92 ${y}H188`} stroke={TEAL} strokeWidth={2} />
      ))}
      {[24, 196].map((x, side) => (
        <g key={x} fill={side ? TINT : FILL} stroke={side ? TEAL : "#4b5563"} strokeWidth={1.5}>
          <path d={`M${x} 24v62c0 8 60 8 60 0V24`} />
          <ellipse cx={x + 30} cy={24} rx={30} ry={9} />
          <path d={`M${x} 45c0 8 60 8 60 0M${x} 66c0 8 60 8 60 0`} fill="none" />
        </g>
      ))}
    </>
  ),
  // Three teams feeding one funnel
  align: (
    <>
      {[22, 55, 88].map((y) => (
        <g key={y}>
          <rect x={16} y={y - 11} width={54} height={22} rx={7} fill={FILL} stroke="#4b5563" />
          <path className="flow" d={`M70 ${y}C100 ${y} 100 55 128 55`} stroke={TEAL} strokeOpacity={0.7} strokeWidth={1.5} />
        </g>
      ))}
      <path d="M128 18L264 42V68L128 92Z" fill={TEAL} fillOpacity={0.18} stroke={TEAL} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M173 26V84M218 34V76" stroke={TEAL} strokeOpacity={0.6} />
    </>
  ),
  // A crowded org with the unused fields struck out
  cleanup: (
    <>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => {
          const keep = (row + col) % 2 === 0;
          const x = 26 + col * 80;
          const y = 8 + row * 25;
          return (
            <g key={`${row}-${col}`}>
              <rect x={x} y={y} width={68} height={18} rx={5} fill={keep ? TINT : "none"} stroke={keep ? TEAL : LINE} strokeDasharray={keep ? undefined : "3 4"} />
              {!keep && <motion.path {...widen(0.1 + row * 0.1)} style={{ originX: 0 }} d={`M${x + 10} ${y + 9}h48`} stroke="#6b7280" strokeWidth={1.5} />}
            </g>
          );
        }),
      )}
    </>
  ),
  // Actuals, then a forecast range that narrows to a target
  forecast: (
    <>
      <path d="M20 100H260" stroke={LINE} strokeWidth={1.5} />
      <path d="M140 58L252 14V44Z" fill={TEAL} fillOpacity={0.16} />
      <motion.path
        d="M24 88L62 76L100 80L140 58"
        stroke={TEAL}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={view}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <path className="flow" d="M140 58L252 28" stroke={TEAL} strokeWidth={2} />
      <circle cx={140} cy={58} r={5} fill={TEAL} />
      <circle cx={252} cy={28} r={7} fill="none" stroke="#22d3ee" strokeWidth={2} />
    </>
  ),
  // One screen of agreed numbers
  dashboard: (
    <>
      <rect x={28} y={6} width={224} height={98} rx={12} stroke="#4b5563" />
      {[42, 110, 178].map((x, i) => (
        <g key={x}>
          <rect x={x} y={18} width={60} height={26} rx={6} fill={i === 0 ? TEAL : FILL} />
          <path d={`M${x + 10} 31h${i === 1 ? 34 : 24}`} stroke={i === 0 ? "#0b1824" : "#6b7280"} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      {[14, 24, 18, 32, 27, 38].map((h, i) => (
        <motion.rect key={i} {...grow(i * 0.06)} style={{ originY: 1 }} x={46 + i * 19} y={94 - h} width={11} height={h} rx={3} fill={TEAL} fillOpacity={0.4 + i * 0.12} />
      ))}
      <circle cx={208} cy={74} r={17} stroke={LINE} strokeWidth={8} />
      <motion.circle
        cx={208}
        cy={74}
        r={17}
        stroke="#22d3ee"
        strokeWidth={8}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 0.68 }}
        viewport={view}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      />
    </>
  ),
  // AI drafts, a person approves, then it goes out
  review: (
    <>
      <path className="flow" d="M84 55H112M168 55H196" stroke={TEAL} strokeWidth={2} />
      <rect x={20} y={23} width={64} height={64} rx={12} fill={FILL} stroke="#4b5563" />
      <path d="M34 43h36M34 55h28M34 67h32" stroke="#9ca3af" strokeWidth={3} strokeLinecap="round" />
      <circle cx={140} cy={55} r={28} fill={TINT} stroke={TEAL} strokeWidth={1.5} />
      <circle cx={140} cy={47} r={8} fill={TEAL} />
      <path d="M125 69c2-13 28-13 30 0" stroke={TEAL} strokeWidth={3} strokeLinecap="round" />
      <rect x={196} y={23} width={64} height={64} rx={12} fill={TEAL} />
      <motion.path
        d="M213 56l10 10 20-22"
        stroke="#0b1824"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={view}
        transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
      />
    </>
  ),
  // A long account list, sorted so the best ones lead
  rank: (
    <>
      {[190, 150, 96, 62].map((w, i) => (
        <g key={w}>
          <rect x={24} y={8 + i * 25} width={18} height={18} rx={6} fill={i < 2 ? TEAL : FILL} stroke={i < 2 ? TEAL : "#4b5563"} />
          <rect x={54} y={12 + i * 25} width={200} height={10} rx={5} fill={FILL} />
          <motion.rect {...widen(0.1 + i * 0.1)} style={{ originX: 0 }} x={54} y={12 + i * 25} width={w} height={10} rx={5} fill={i < 2 ? TEAL : "#6b7280"} />
        </g>
      ))}
    </>
  ),
  // Quiet leads, one of them answering and booking a meeting
  revive: (
    <>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const live = row === 1 && col === 3;
          return <circle key={`${row}-${col}`} cx={28 + col * 22} cy={22 + row * 22} r={6} fill={live ? TEAL : FILL} stroke={live ? TEAL : "#4b5563"} />;
        }),
      )}
      <path className="flow" d="M102 44H134M194 44H214" stroke={TEAL} strokeWidth={2} />
      <path d="M144 22h40a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10h-22l-12 12V66h-6a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10Z" fill={TINT} stroke={TEAL} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M147 38h34M147 50h22" stroke={TEAL} strokeWidth={3} strokeLinecap="round" />
      <rect x={214} y={22} width={46} height={46} rx={10} fill={TEAL} />
      <path d="M214 36h46M226 17v10M248 17v10" stroke="#0b1824" strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
  // From an empty start to a climbing line of steps
  launch: (
    <>
      <path d="M20 100H260" stroke={LINE} strokeWidth={1.5} />
      {[10, 24, 42, 64].map((h, i) => (
        <motion.rect key={h} {...grow(i * 0.1)} style={{ originY: 1 }} x={40 + i * 50} y={100 - h} width={50} height={h} fill={TEAL} fillOpacity={0.2 + i * 0.22} />
      ))}
      <path d="M215 36V8" stroke="#22d3ee" strokeWidth={2} strokeLinecap="round" />
      <path d="M215 8h24l-7 8 7 8h-24Z" fill="#22d3ee" />
    </>
  ),
  // A funnel with its gaps closed
  leak: (
    <>
      <path d="M24 14L256 40V70L24 96Z" fill={TEAL} fillOpacity={0.14} stroke={TEAL} strokeWidth={1.5} strokeLinejoin="round" />
      <path className="flow" d="M40 55H244" stroke={TEAL} strokeWidth={2} />
      {[88, 162].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${91 - i * 8}v16`} stroke="#6b7280" strokeWidth={2} strokeDasharray="2 5" strokeLinecap="round" />
          <motion.path
            d={`M${x - 15} ${90.5 - i * 8.2}L${x + 15} ${87 - i * 8.2}`}
            stroke="#22d3ee"
            strokeWidth={6}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={view}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.2, ease: "easeOut" }}
          />
        </g>
      ))}
    </>
  ),
  // Mixed records pass a check and come out clean
  filter: (
    <>
      {[[30, 24], [58, 42], [34, 62], [66, 78], [88, 26], [94, 60], [40, 92]].map(([x, y], i) => (
        <rect key={i} x={x - 7} y={y - 7} width={14} height={14} rx={i % 3 === 0 ? 7 : 3} fill={i % 2 ? FILL : "none"} stroke="#6b7280" strokeDasharray={i % 2 ? undefined : "3 3"} />
      ))}
      <rect x={124} y={8} width={26} height={94} rx={10} fill={TEAL} />
      <path d="M131 55l5 5 8-10" stroke="#0b1824" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      {[28, 55, 82].map((y, i) => (
        <g key={y}>
          <path className="flow" d={`M150 ${y}H180`} stroke={TEAL} strokeWidth={2} />
          <motion.rect {...widen(0.2 + i * 0.1)} style={{ originX: 0 }} x={180} y={y - 9} width={76} height={18} rx={6} fill={TINT} stroke={TEAL} />
        </g>
      ))}
    </>
  ),
  // One account and the people who decide
  people: (
    <>
      {[28, 102, 178, 252].map((x, i) => (
        <path key={x} className="flow" d={`M140 32V52H${x}V72`} stroke={TEAL} strokeOpacity={i === 1 ? 1 : 0.55} strokeWidth={1.5} />
      ))}
      <rect x={112} y={4} width={56} height={30} rx={8} fill={TEAL} />
      <path d="M126 19h28" stroke="#0b1824" strokeWidth={3} strokeLinecap="round" />
      {[28, 102, 178, 252].map((x) => (
        <g key={x}>
          <circle cx={x} cy={80} r={8} fill={TINT} stroke={TEAL} strokeWidth={1.5} />
          <path d={`M${x - 14} 104c2-15 26-15 28 0`} fill={TINT} stroke={TEAL} strokeWidth={1.5} strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
};

export default function OfferingGraphic({ name, className = "" }: { name: OfferingGraphicName; className?: string }) {
  return (
    <svg viewBox="0 0 280 110" fill="none" className={`offering-graphic h-[120px] w-full ${className}`} aria-hidden="true">
      {graphics[name]}
    </svg>
  );
}
