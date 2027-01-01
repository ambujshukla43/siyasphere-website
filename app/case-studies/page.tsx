import type { Metadata } from "next";
import CaseStudiesHero from "@/components/sections/CaseStudiesHero";
import UseCases from "@/components/sections/UseCases";
import CTASection from "@/components/sections/CTASection";
import MotionProvider from "@/components/ui/MotionProvider";

export const metadata: Metadata = {
  title: "Case Studies | GTM Transformation Results | SiyaSphere",
  description: "15 GTM case studies from B2B companies: the problem, what we built and what changed, across RevOps, lead routing, automation and AI prospecting.",
  keywords: "GTM case studies, RevOps results, marketing automation success, sales analytics implementation, B2B SaaS growth, lead routing optimization",
  openGraph: {
    title: "Case Studies | SiyaSphere",
    description: "Real results from real companies scaling their GTM systems.",
    url: "https://www.siyasphere.in/case-studies",
    type: "website",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <MotionProvider>
      <CaseStudiesHero />
      <UseCases />
      <CTASection />
    </MotionProvider>
  );
}

