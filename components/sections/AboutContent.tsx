"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Card from "@/components/ui/Card";
import OfferingGraphic, { type OfferingGraphicName } from "@/components/sections/OfferingGraphic";

const audiences: { title: string; need: string; href: string; link: string; graphic: OfferingGraphicName }[] = [
  {
    title: "Marketing Ops Leaders",
    need: "You need attribution and campaign tracking you can defend in a budget meeting.",
    href: "/solutions/marketing-analytics-attribution",
    link: "Marketing attribution",
    graphic: "analyse",
  },
  {
    title: "RevOps Teams",
    need: "You need clear visibility, accurate forecasts and systems that support how you work.",
    href: "/solutions/revops-consulting",
    link: "RevOps consulting",
    graphic: "dashboard",
  },
  {
    title: "SDR & Sales Leaders",
    need: "You want less manual work, routing that works and tools your team will actually use.",
    href: "/solutions/lead-routing",
    link: "Lead routing",
    graphic: "route",
  },
  {
    title: "Founders at Growth-Stage Companies",
    need: "You are ready to scale, and your GTM systems are holding you back.",
    href: "/solutions/ai-gtm-tech-stack",
    link: "GTM tech stack",
    graphic: "integrate",
  },
];

const values = [
  { title: "Technical excellence", description: "We build, integrate and optimize systems ourselves. What we hand over is ready for daily use." },
  { title: "Business outcomes", description: "Technology is a means to an end. We measure work by revenue, productivity and time saved." },
  { title: "Speed to value", description: "Work is planned in weeks, with clear milestones and something useful at each one." },
  { title: "No fluff", description: "We tell you what you need to hear, in plain language, even when it is not what you hoped for." },
];

const work = ["Audit", "Design", "Build", "Integrate", "Optimize", "Support"];
const coverage = [
  { who: "Strategy-only agency", steps: 1 },
  { who: "Design-only consultant", steps: 2 },
  { who: "SiyaSphere", steps: 6 },
];

const heading = "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100";

export default function AboutContent() {
  return (
    <>
      {/* Who we serve */}
      <section className="section-padding bg-gray-950">
        <div className="container-custom">
          <h2 className={`${heading} mb-12`}>Who We Serve</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {audiences.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              >
                <Card hover className="group flex h-full flex-col">
                  <div className="mb-7 rounded-lg bg-gray-950/60 px-4 py-6">
                    <OfferingGraphic name={a.graphic} />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-semibold text-white mb-3">{a.title}</h3>
                  <p className="text-gray-400 mb-5">{a.need}</p>
                  <Link href={a.href} className="mt-auto self-start font-semibold text-[#7FC6C4] underline decoration-[#7FC6C4]/40 underline-offset-4 hover:text-cyan-400">
                    {a.link}
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why we're different */}
      <section className="section-padding bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950">
        <div className="container-custom">
          <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className={`${heading} lg:col-span-6`}>Why We&apos;re Different</h2>
            <p className="text-lg text-gray-400 lg:col-span-6">
              Plans are easy to buy. Getting them built and working is harder, so we do both and stay after launch.
            </p>
          </div>

          <div>
            <div className="hidden grid-cols-6 pb-4 text-gray-400 md:grid" aria-hidden="true">
              {work.map((w) => (
                <span key={w} className="pl-4">{w}</span>
              ))}
            </div>
            <ul className="divide-y divide-gray-800 border-y border-gray-800">
              {coverage.map((c, i) => {
                const ours = c.steps === work.length;
                return (
                  <li key={c.who} className="py-5">
                    <p className={`mb-3 ${ours ? "text-lg font-semibold text-white" : "text-gray-300"}`}>
                      {c.who}
                      <span className="sr-only">: {work.slice(0, c.steps).join(", ")}</span>
                    </p>
                    <div style={{ width: `${(c.steps / work.length) * 100}%` }}>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                        className={`origin-left rounded-md ${ours ? "h-14 bg-gradient-to-r from-[#7FC6C4] to-cyan-400" : "h-9 bg-gray-700"}`}
                      />
                    </div>
                    <p className="mt-2 text-sm text-gray-400 md:hidden" aria-hidden="true">{work.slice(0, c.steps).join(", ")}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-950">
        <div className="container-custom grid gap-10 lg:grid-cols-12 lg:gap-12">
          <h2 className={`${heading} lg:col-span-4`}>Our Values</h2>
          <dl className="lg:col-span-8">
            {values.map((v) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="grid gap-2 border-t border-gray-800 py-7 sm:grid-cols-5 sm:gap-8"
              >
                <dt className="text-xl font-semibold text-white sm:col-span-2">{v.title}</dt>
                <dd className="text-gray-400 leading-relaxed sm:col-span-3">{v.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
