"use client";

import { motion } from "framer-motion";
import { Box, project, systemShapes } from "@/components/ui/iso";

/* One small go-to-market system in five states: 0 disconnected, 1 planned, 2 built, 3 tested, 4 live. */
export type BuildStage = 0 | 1 | 2 | 3 | 4;

const SPREAD = 1.45;

/* Ordered back to front. `shape` picks a drawing from systemShapes, `loose` is its offset in the disconnected state. */
const parts = [
  { shape: 4, at: [-SPREAD, -SPREAD], top: 2.2, loose: [26, -14] },
  { shape: 2, at: [SPREAD, -SPREAD], top: 1.95, loose: [22, 16] },
  { shape: 0, at: [-SPREAD, SPREAD], top: 1.25, loose: [-30, -12] },
  { shape: 1, at: [SPREAD, SPREAD], top: 1.65, loose: [-18, 16] },
] as const;

/* Contact lists, database, ranked accounts, pipeline */
const route = [parts[2], parts[3], parts[1], parts[0]]
  .map(({ at }) => project(at[0], at[1]).map((n) => n.toFixed(1)).join())
  .join("L");

const stateClass = ["is-loose", "is-planned", "", "", "is-active"];

export default function BuildGraphic({ stage, label, className = "" }: { stage: BuildStage; label: string; className?: string }) {
  return (
    <svg viewBox="-225 -205 450 345" className={`iso ${className}`} role="img" aria-label={label}>
      <g className="iso-stage iso-static">
        <Box x={0} y={0} z={-0.12} w={5} d={5} h={0.12} />
      </g>

      <motion.path
        d={`M${route}`}
        className={`iso-link${stage === 4 ? " is-flowing" : ""}`}
        initial={false}
        animate={{ opacity: stage === 0 ? 0 : stage === 1 ? 0.45 : 1 }}
        transition={{ duration: 0.5 }}
      />

      {parts.map(({ shape, at, top, loose }, i) => {
        const [x, y] = project(at[0], at[1], top);
        return (
          <motion.g
            key={shape}
            className={`iso-stage iso-static ${stateClass[stage]}`}
            initial={false}
            animate={{ x: stage === 0 ? loose[0] : 0, y: stage === 0 ? loose[1] : 0 }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {systemShapes[shape](at[0], at[1])}
            <motion.g
              initial={false}
              animate={{ opacity: stage === 3 ? 1 : 0, y: stage === 3 ? 0 : 8 }}
              transition={{ duration: 0.3, delay: stage === 3 ? 0.15 + i * 0.12 : 0 }}
            >
              <circle cx={x.toFixed(1)} cy={(y - 22).toFixed(1)} r={13} fill="#22d3ee" />
              <polyline
                points={`${(x - 6).toFixed(1)},${(y - 22).toFixed(1)} ${(x - 1.5).toFixed(1)},${(y - 17).toFixed(1)} ${(x + 6.5).toFixed(1)},${(y - 27).toFixed(1)}`}
                fill="none"
                stroke="#0b1824"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>
        );
      })}
    </svg>
  );
}
