"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import GTMSystemGraphic from "@/components/sections/GTMSystemGraphic";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950 pt-10 lg:pt-12 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#7FC6C4]/20 rounded-full filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-100 leading-[1.1] tracking-tight lg:col-span-7"
          >
            Scale Revenue by Fixing Your{" "}
            <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">
              Broken <span className="whitespace-nowrap">Go-To-Market</span> Systems
            </span>
          </motion.h1>

          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <p className="text-lg sm:text-xl text-gray-400 mb-7 max-w-xl">
              We connect your CRM, marketing automation and AI workflows, so good leads reach the right rep and stop getting lost.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="/contact" variant="primary" className="whitespace-nowrap">
                Start Your GTM Audit
              </Button>
              <Button href="/case-studies" variant="outline" className="whitespace-nowrap">
                View Case Studies
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 lg:mt-6">
          <GTMSystemGraphic />
        </div>
      </div>
    </section>
  );
}
