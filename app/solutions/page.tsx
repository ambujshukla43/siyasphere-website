import type { Metadata } from "next";
import SolutionsHero from "@/components/sections/SolutionsHero";
import SolutionsGrid from "@/components/sections/SolutionsGrid";
import GTMSystemFilm from "@/components/sections/GTMSystemFilm";
import SolutionsDifferentiation from "@/components/sections/SolutionsDifferentiation";
import SolutionsCTA from "@/components/sections/SolutionsCTA";
import MotionProvider from "@/components/ui/MotionProvider";

export const metadata: Metadata = {
  title: "GTM Solutions: RevOps, Automation & AI | SiyaSphere",
  description: "GTM solutions for B2B SaaS: RevOps, lead routing, Salesforce, attribution, forecasting, tech stack integration and AI workflows with human review.",
  keywords: "RevOps solutions, marketing automation platforms, GTM tech stack, sales analytics, lead routing, data integration, Salesforce, HubSpot, Marketo, Pardot, Outreach",
  openGraph: {
    title: "GTM Solutions | SiyaSphere",
    description: "AI-powered GTM solutions to transform your revenue engine.",
    url: "https://www.siyasphere.in/solutions",
    type: "website",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <MotionProvider>
      <SolutionsHero />
      <SolutionsGrid />
      <GTMSystemFilm />
      <SolutionsDifferentiation />
      <SolutionsCTA />
    </MotionProvider>
  );
}

