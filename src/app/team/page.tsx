import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { TeamSection } from "@/components/TeamSection";
import { AboutSection } from "@/components/AboutSection";
import { StatsStrip } from "@/components/StatsStrip";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import {
  LeadershipStructureSection,
  SafetyQualitySection,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Leadership & Team | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "Meet the directors and management team behind RK INFRA ELECTROMECH PRIVATE LIMITED.",
};

export default function TeamPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Leadership"
        title="Our Leadership & Team"
        description="Experienced directors and operations leadership committed to timely delivery, quality execution, and site safety."
      />
      <TeamSection />
      <LeadershipStructureSection />
      <StatsStrip />
      <AboutSection />
      <SafetyQualitySection />
      <WhyChooseSection />
    </PageShell>
  );
}
