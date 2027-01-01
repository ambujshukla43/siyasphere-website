"use client";

import { motion } from "framer-motion";
import BuildGraphic, { type BuildStage } from "@/components/sections/BuildGraphic";

const captions = [
  "Today: good tools, not connected",
  "First, a plan",
  "Then everything gets connected",
  "Each part is checked",
  "Request sent. We'll take it from here",
];

export default function ContactHero({ stage }: { stage: BuildStage }) {
  return (
    <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
      <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-100 leading-[1.1] tracking-tight mb-6">
        Book a{" "}
        <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">GTM Audit</span>
      </h1>
      <p className="text-lg sm:text-xl text-gray-400 max-w-xl">
        Let&apos;s find what&apos;s broken in your Go-To-Market systems and how to fix it.
      </p>
      <p className="mt-4 text-gray-400">
        Prefer email? Write to{" "}
        <a href="mailto:contact@siyasphere.in" className="font-semibold text-[#7FC6C4] underline-offset-4 hover:underline">
          contact@siyasphere.in
        </a>
      </p>
      <div className="mt-8 hidden max-w-[420px] lg:block">
        <BuildGraphic stage={stage} label="Four go-to-market tools that connect as you fill in the form" className="h-auto w-full" />
        <p className="mt-2 text-center text-gray-400">{captions[stage]}</p>
      </div>
    </motion.div>
  );
}
