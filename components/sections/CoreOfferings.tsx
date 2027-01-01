"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import OfferingGraphic, { type OfferingGraphicName } from "@/components/sections/OfferingGraphic";
import Link from "next/link";

const offerings: { title: string; description: string; tools: string[]; graphic: OfferingGraphicName; href: string }[] = [
  {
    title: "GTM Tech Stack Integration",
    description:
      "Salesforce, marketing automation, ABM and enrichment tools connected, so every team works from the same records.",
    tools: ["Salesforce", "Salesforce Account Engagement", "Marketo", "Outreach", "Demandbase", "ZoomInfo", "Lusha", "Apollo"],
    graphic: "integrate",
    href: "/solutions/ai-gtm-tech-stack",
  },
  {
    title: "Intelligent Lead Routing & Qualification",
    description:
      "Leads are cleaned, scored and sent to the right rep based on territory, account fit and who has capacity.",
    tools: ["Lead Routing", "Deduplication", "Enrichment", "Lead Scoring"],
    graphic: "route",
    href: "/solutions/lead-routing",
  },
  {
    title: "Revenue Operations & Analytics",
    description:
      "One view of the funnel, from first campaign to closed deal, with attribution and forecasts leadership can agree on.",
    tools: ["Funnel Analytics", "Attribution", "Revenue Dashboards", "Forecasting"],
    graphic: "analyse",
    href: "/solutions/revops-consulting",
  },
  {
    title: "Sales & Marketing Automation",
    description:
      "Salesforce Flow and API automation takes over lead processing, campaign steps and SDR admin.",
    tools: ["Salesforce Flows", "Campaign Automation", "Workflow Optimization"],
    graphic: "automate",
    href: "/solutions/salesforce-consulting",
  },
  {
    title: "AI-Driven Intelligence & Enrichment",
    description:
      "AI researches accounts, fills in missing data and ranks leads. Your team reviews what matters before it goes out.",
    tools: ["AI Enrichment", "Predictive Analytics", "Smart Routing"],
    graphic: "enrich",
    href: "/solutions/ai-gtm-workflows",
  },
  {
    title: "GTM Data Migration & Modernisation",
    description:
      "Move off an old CRM or marketing platform with clean, deduplicated data and rules that keep it that way.",
    tools: ["CRM Migration", "Deduplication", "Data Governance", "Salesforce", "HubSpot"],
    graphic: "migrate",
    href: "/solutions/crm-data-migration",
  },
];


export default function CoreOfferings() {
  return (
    <section className="section-padding bg-gray-950">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100 mb-4">
            What We Do
          </h2>
          <p className="text-xl text-gray-400">
            Six ways we fix the systems between your first touch and your closed deal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((offering, index) => (
            <motion.div
              key={offering.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <Card hover className="group h-full flex flex-col">
                <div className="mb-7 rounded-lg bg-gray-950/60 px-4 py-5">
                  <OfferingGraphic name={offering.graphic} />
                </div>
                <h3 className="text-xl font-semibold text-gray-100 mb-3">
                  <Link href={offering.href} className="hover:text-[#7FC6C4] transition-colors">
                    {offering.title}
                  </Link>
                </h3>
                <p className="text-gray-400 mb-6 flex-grow">{offering.description}</p>
                <div className="flex flex-wrap gap-2">
                  {offering.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-[#7FC6C4]/20 text-[#7FC6C4] text-xs font-medium rounded-full border border-[#7FC6C4]/30"
                    >
                      {tool}
                    </span>
                  ))}
                  {offering.tools.length > 3 && (
                    <span className="px-3 py-1 bg-gray-800 text-gray-400 text-xs font-medium rounded-full border border-gray-700">
                      +{offering.tools.length - 3} more
                    </span>
                  )}
                </div>
                <Link
                  href={offering.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7FC6C4] hover:opacity-80"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            href="/solutions"
            className="text-[#7FC6C4] hover:text-cyan-400 font-semibold text-lg"
          >
            Explore all solutions →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

