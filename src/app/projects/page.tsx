import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { HighlightsSection } from "@/components/HighlightsSection";
import { StatsStrip } from "@/components/StatsStrip";
import { ClientsSection } from "@/components/ClientsSection";
import { ProcessSection } from "@/components/ProcessSection";
import {
  CompanyVerticalsSection,
  SafetyQualitySection,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Projects & Field Execution | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "View project highlights and on-site execution works across Solar, Power Plant, Construction, and Manpower Supply.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Portfolio & Field Work"
        title="Projects"
        description="Explore our project highlights alongside real on-site HV/LT terminations, inverter station works, and commissioning executions."
      />
      <StatsStrip />
      <HighlightsSection />
      <CompanyVerticalsSection />
      <SafetyQualitySection />
      <ClientsSection />
      <ProcessSection />
    </PageShell>
  );
}
