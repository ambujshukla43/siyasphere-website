import type { OfferingGraphicName } from "@/components/sections/OfferingGraphic";

export type Comparison = { label: string; before: string; after: string; from: number; to: number };
export type Funnel = { label: string; value: string; amount: number }[];

type CaseVisual = {
  graphic: OfferingGraphicName;
  /** Before and after figures, all taken from the matching entry in lib/caseStudies.ts. */
  comparisons?: Comparison[];
  /** Set when only a percentage change is published, so the bars start from 100. */
  indexed?: boolean;
  funnel?: Funnel;
};

export const caseVisuals: Record<string, CaseVisual> = {
  "ai-prospecting-engine-seamless-ai-clay": {
    graphic: "enrich",
    comparisons: [
      { label: "SDR-sourced pipeline per quarter", before: "$410K", after: "$1.31M", from: 410, to: 1310 },
      { label: "Valid contacts", before: "61%", after: "91%", from: 61, to: 91 },
      { label: "New accounts per rep, per month", before: "~70", after: "~140", from: 70, to: 140 },
    ],
  },
  "actively-ai-account-prioritization": {
    graphic: "rank",
    comparisons: [{ label: "Win rate", before: "14%", after: "26%", from: 14, to: 26 }],
  },
  "conversica-ai-sdr-dormant-leads": {
    graphic: "revive",
    funnel: [
      { label: "Dormant leads contacted", value: "8,000", amount: 8000 },
      { label: "Conversations started", value: "504", amount: 504 },
      { label: "Meetings booked", value: "187", amount: 187 },
    ],
  },
  "outbound-gtm-launch-apollo-seamless-ai": {
    graphic: "launch",
    comparisons: [{ label: "Reply rate", before: "~1%", after: "6.4%", from: 1, to: 6.4 }],
  },
  "revops-gtm-redesign-lead-leakage": {
    graphic: "leak",
    indexed: true,
    comparisons: [{ label: "Lead leakage", before: "100", after: "65", from: 100, to: 65 }],
  },
  "zero-downtime-crm-migration": { graphic: "migrate" },
  "salesforce-lead-routing-leandata": {
    graphic: "route",
    indexed: true,
    comparisons: [
      { label: "Lead contact rate", before: "100", after: "140", from: 100, to: 140 },
      { label: "SDR productivity", before: "100", after: "125", from: 100, to: 125 },
    ],
  },
  "multi-touch-attribution-marketing-efficiency": { graphic: "analyse" },
  "ai-sales-forecasting-accuracy": { graphic: "forecast" },
  "human-in-the-loop-ai-gtm-automation": {
    graphic: "review",
    comparisons: [
      { label: "Research and data entry per SDR, per week", before: "~15 hrs", after: "~3 hrs", from: 15, to: 3 },
      { label: "Time to first touch on a new lead", before: "~26 hrs", after: "~8 hrs", from: 26, to: 8 },
      { label: "Required CRM fields complete", before: "~70%", after: "~96%", from: 70, to: 96 },
    ],
  },
  "unified-gtm-reporting-single-source-of-truth": { graphic: "dashboard" },
  "salesforce-org-cleanup-performance": {
    graphic: "cleanup",
    indexed: true,
    comparisons: [
      { label: "Page load time", before: "100", after: "40", from: 100, to: 40 },
      { label: "Support tickets", before: "100", after: "50", from: 100, to: 50 },
    ],
  },
  "leandata-ringlead-data-quality-routing": {
    graphic: "filter",
    indexed: true,
    comparisons: [{ label: "Manual routing time", before: "100", after: "15", from: 100, to: 15 }],
  },
  "account-research-decision-maker-mapping": {
    graphic: "people",
    funnel: [
      { label: "Accounts researched", value: "450", amount: 450 },
      { label: "Legacy technology confirmed", value: "346", amount: 346 },
      { label: "Ready for outreach", value: "224", amount: 224 },
    ],
  },
  "salesforce-sdr-custom-object": {
    graphic: "automate",
    comparisons: [
      { label: "SDR to AE handoff time", before: "2 days", after: "<4 hrs", from: 48, to: 4 },
      { label: "SDR activity visible in Salesforce", before: "0%", after: "100%", from: 0, to: 100 },
    ],
  },
};
