"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import OfferingGraphic, { type OfferingGraphicName } from "@/components/sections/OfferingGraphic";
import { solutions } from "@/lib/solutions";

const graphics: Record<string, OfferingGraphicName> = {
  "revops-consulting": "align",
  "lead-routing": "route",
  "salesforce-consulting": "cleanup",
  "crm-data-migration": "migrate",
  "marketing-analytics-attribution": "analyse",
  "sales-analytics-forecasting": "forecast",
  "gtm-dashboards": "dashboard",
  "ai-gtm-workflows": "review",
  "ai-workflow-deployment": "automate",
  "ai-gtm-tech-stack": "integrate",
  "account-research-prospect-intelligence": "enrich",
};

export default function SolutionsGrid() {
  return (
    <section className="section-padding bg-gray-950">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {solutions.map((solution, index) => {
            // An odd number of services: the first one takes the full row so the grid ends even.
            const wide = index === 0 && solutions.length % 2 === 1;
            return (
              <motion.div
                key={solution.slug}
                id={solution.anchor}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
                className={`scroll-mt-24 ${wide ? "lg:col-span-2" : ""}`}
              >
                <Card hover className={`group grid h-full content-start gap-7 ${wide ? "lg:grid-cols-2 lg:items-center lg:gap-12" : ""}`}>
                  <div className={`flex items-center rounded-lg bg-gray-950/60 px-4 ${wide ? "py-6 lg:order-2 lg:h-full lg:py-12" : "py-6"}`}>
                    <OfferingGraphic name={graphics[solution.slug] ?? "integrate"} className={wide ? "lg:h-[180px]" : ""} />
                  </div>
                  <div>
                    <h2 className={`font-bold text-white mb-2 ${wide ? "text-2xl lg:text-4xl" : "text-2xl"}`}>
                      <Link href={`/solutions/${solution.slug}`} className="hover:text-[#7FC6C4] transition-colors">
                        {solution.title}
                      </Link>
                    </h2>
                    <p className="text-[#7FC6C4] font-semibold">{solution.tagline}</p>
                    <ul className="my-5 space-y-2.5">
                      {solution.outcomes.slice(0, wide ? 3 : 2).map((outcome) => (
                        <li key={outcome} className="text-gray-400 leading-relaxed border-l-2 border-gray-700 pl-4">
                          {outcome}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/solutions/${solution.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7FC6C4] hover:opacity-80">
                      Explore {solution.navLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
