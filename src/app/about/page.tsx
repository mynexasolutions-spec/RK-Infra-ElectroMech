import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { StatsStrip } from "@/components/StatsStrip";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ClientsSection } from "@/components/ClientsSection";
import {
  CompanyVerticalsSection,
  SafetyQualitySection,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "About Us | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "Learn about RK INFRA ELECTROMECH PRIVATE LIMITED (CIN: U43210BR2026PTC090277) — reliable EPC, infrastructure, and overseas manpower solutions.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="About Company"
        title="About Us"
        description="Delivering high-quality EPC execution, electromechanical works, civil infrastructure, and skilled manpower across India and overseas."
      />
      <StatsStrip />
      <AboutSection />
      <CompanyVerticalsSection />
      <SafetyQualitySection />
      <WhyChooseSection />
      <ProcessSection />
      <ClientsSection />
    </PageShell>
  );
}
