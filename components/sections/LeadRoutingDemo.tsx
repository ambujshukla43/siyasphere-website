"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import LineIcon, { type IconName } from "@/components/ui/LineIcon";
import Button from "@/components/ui/Button";

type Option = { label: string; points: number };

const questions: { id: string; label: string; options: Option[] }[] = [
  {
    id: "source",
    label: "What did they do?",
    options: [
      { label: "Asked for a demo", points: 40 },
      { label: "Joined a webinar", points: 22 },
      { label: "Downloaded a guide", points: 10 },
    ],
  },
  {
    id: "size",
    label: "How big is the company?",
    options: [
      { label: "500+", points: 30 },
      { label: "51–500", points: 22 },
      { label: "1–50", points: 8 },
    ],
  },
  {
    id: "crm",
    label: "Do they use Salesforce?",
    options: [
      { label: "Yes", points: 15 },
      { label: "No", points: 4 },
    ],
  },
  {
    id: "hiring",
    label: "Are they hiring in sales?",
    options: [
      { label: "Yes", points: 15 },
      { label: "No", points: 0 },
    ],
  },
];

const destinations: { title: string; action: string; min: number; icon: IconName }[] = [
  { title: "Account executive", action: "Slack alert and a call task, due in 15 minutes", min: 75, icon: "briefcase" },
  { title: "SDR", action: "Added to an outreach sequence the same day", min: 45, icon: "send" },
  { title: "Nurture", action: "Helpful emails until they show stronger intent", min: 0, icon: "megaphone" },
];

const RADIUS = 84;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function LeadRoutingDemo() {
  const [answers, setAnswers] = useState<Record<string, number>>({ source: 0, size: 1, crm: 0, hiring: 1 });
  const reduced = useReducedMotion();

  const score = questions.reduce((sum, q) => sum + q.options[answers[q.id]].points, 0);
  const route = destinations.findIndex((d) => score >= d.min);

  const value = useMotionValue(score);
  const shown = useTransform(value, (v) => Math.round(v).toString());
  const offset = useTransform(value, (v) => CIRCUMFERENCE * (1 - v / 100));

  useEffect(() => {
    const controls = animate(value, score, { duration: reduced ? 0 : 0.6, ease: "easeOut" });
    return () => controls.stop();
  }, [score, reduced, value]);

  return (
    <section id="demo" className="section-padding bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <div className="container-custom">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            See Where Your Next Lead{" "}
            <span className="bg-gradient-to-r from-[#7FC6C4] to-cyan-400 bg-clip-text text-transparent">Should Go</span>
          </h2>
          <p className="max-w-3xl text-lg text-gray-400">
            Change the lead and watch it get scored and routed. This is the kind of logic we build inside your CRM.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 lg:grid-cols-[minmax(0,5fr)_minmax(0,3.2fr)_72px_minmax(0,4.2fr)]">
          {/* The lead */}
          <div className="space-y-6 p-6 lg:p-8">
            {questions.map((q) => (
              <fieldset key={q.id}>
                <legend className="mb-2.5 text-sm font-medium text-gray-300">{q.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((option, i) => (
                    <label key={option.label} className="cursor-pointer">
                      <input
                        type="radio"
                        name={`lead-${q.id}`}
                        className="peer sr-only"
                        checked={answers[q.id] === i}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                      />
                      <span className="flex min-h-[44px] items-center rounded-lg border border-gray-700 px-4 text-sm font-medium text-gray-300 transition-colors hover:border-[#7FC6C4]/60 peer-checked:border-[#7FC6C4] peer-checked:bg-[#7FC6C4]/15 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#7FC6C4] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-gray-900">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          {/* The score */}
          <div className="flex flex-col items-center justify-center border-t border-gray-800 p-6 lg:border-l lg:border-t-0">
            <div className="relative h-[200px] w-[200px]">
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="#1f2937" strokeWidth="12" />
                <motion.circle
                  cx="100"
                  cy="100"
                  r={RADIUS}
                  fill="none"
                  stroke="#7FC6C4"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  style={{ strokeDashoffset: offset }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
                <motion.span className="text-5xl font-bold tabular-nums text-white">{shown}</motion.span>
                <span className="text-sm text-gray-400">out of 100</span>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-gray-400">Lead score</p>
            <p className="sr-only" aria-live="polite">
              Lead score {score} out of 100. Routed to {destinations[route].title}.
            </p>
          </div>

          {/* The route */}
          <svg viewBox="0 0 72 300" preserveAspectRatio="none" className="hidden h-full w-full lg:block" aria-hidden="true">
            {[50, 150, 250].map((y, i) => (
              <path
                key={y}
                d={`M0 150 C36 150 36 ${y} 72 ${y}`}
                fill="none"
                vectorEffect="non-scaling-stroke"
                className={i === route ? "route-line is-active" : "route-line"}
              />
            ))}
          </svg>

          <ul className="grid gap-3 border-t border-gray-800 p-6 lg:grid-rows-3 lg:gap-4 lg:border-t-0 lg:py-8 lg:pl-0 lg:pr-8">
            {destinations.map((d, i) => {
              const on = i === route;
              return (
                <li
                  key={d.title}
                  className={`flex items-center gap-4 rounded-xl border p-4 transition-colors duration-300 ${
                    on ? "border-[#7FC6C4] bg-[#7FC6C4]/10" : "border-gray-800"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                      on ? "bg-[#7FC6C4] text-gray-950" : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    <LineIcon name={d.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className={`block font-semibold ${on ? "text-white" : "text-gray-400"}`}>{d.title}</span>
                    <span className={`block text-sm ${on ? "text-gray-300" : "text-gray-400"}`}>{d.action}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-400">Example rules. We set yours from your own data during the audit.</p>
          <Button href="/solutions/lead-routing" variant="outline">
            See Lead Routing
          </Button>
        </div>
      </div>
    </section>
  );
}
