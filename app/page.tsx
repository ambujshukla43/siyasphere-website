import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import CaseResults from "@/components/sections/CaseResults";
import LeadRoutingDemo from "@/components/sections/LeadRoutingDemo";
import MotionProvider from "@/components/ui/MotionProvider";
import CoreOfferings from "@/components/sections/CoreOfferings";
import SocialProof from "@/components/sections/SocialProof";
import CTASection from "@/components/sections/CTASection";
import GTMTechStack from "@/components/sections/GTMTechStack";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "SiyaSphere | AI-Powered Go-To-Market Systems",
  description: "Transform your broken GTM systems with AI-powered RevOps, marketing automation, tech integration, and sales analytics. Scale revenue for B2B SaaS companies.",
  keywords: "GTM systems, RevOps consulting, marketing automation, tech stack integration, sales analytics, lead routing, B2B SaaS, demand generation",
  openGraph: {
    title: "SiyaSphere | AI-Powered GTM Systems",
    description: "Scale revenue by fixing broken go-to-market systems through AI and RevOps.",
    url: "https://www.siyasphere.in",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <MotionProvider>
      <Hero />
      <SocialProof />
      <CaseResults />
      <LeadRoutingDemo />
      <CoreOfferings />
      <GTMTechStack />
      <FAQ />
      <CTASection />
    </MotionProvider>
  );
}

