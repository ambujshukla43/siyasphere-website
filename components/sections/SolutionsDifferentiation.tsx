"use client";

import { motion } from "framer-motion";
import LineIcon, { type IconName } from "@/components/ui/LineIcon";

const points: { title: string; description: string; icon: IconName }[] = [
  {
    title: "AI-first, human-governed",
    description: "AI handles the volume and the repetition. Your team sets the rules and approves what matters.",
    icon: "users",
  },
  {
    title: "RevOps-led, not tool-led",
    description: "We design around your process first, then choose and connect the tools that serve it.",
    icon: "workflow",
  },
  {
    title: "Built to keep working",
    description: "Documented workflows, governed data and trained teams, so the system holds up as you grow.",
    icon: "shieldCheck",
  },
];

export default function SolutionsDifferentiation() {
  return (
    <section className="section-padding bg-gradient-to-b from-gray-950 to-gray-900 border-t border-[#7FC6C4]/20">
      <div className="container-custom">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-12">Why SiyaSphere</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="border-t border-[#7FC6C4]/40 pt-6"
            >
              <LineIcon name={point.icon} className="h-8 w-8 text-[#7FC6C4]" />
              <h3 className="mt-5 mb-3 text-xl font-bold text-white">{point.title}</h3>
              <p className="text-gray-400 leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
