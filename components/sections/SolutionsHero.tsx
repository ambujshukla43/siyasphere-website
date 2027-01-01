"use client";

import { motion } from "framer-motion";
import SolutionFinder from "@/components/sections/SolutionFinder";

export default function SolutionsHero() {
  return (
    <section className="py-14 lg:py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 border-b border-[#7FC6C4]/20">
      <div className="container-custom">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              AI-Powered{" "}
              <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">
                GTM Execution at Scale
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed">
              We automate the repetitive work, clean up the data and connect the tools. Your team keeps the decisions that need judgment.
            </p>
          </div>
          <SolutionFinder />
        </motion.div>
      </div>
    </section>
  );
}
