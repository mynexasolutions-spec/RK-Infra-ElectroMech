import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { ServicesGridClient } from "@/components/ServiceDetailActions";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import {
  DetailedServicesBreakdown,
  SafetyQualitySection,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Our Services | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "Explore Solar Plant Projects, Power Plant & Industrial Projects, Construction & Infrastructure, and Manpower Supply services.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Engineering & Execution"
        title="Our Services"
        description="Cost-efficient, safety-first engineering services across Solar Plants, Power Plants, Industrial Construction, and Domestic & Overseas Manpower Supply."
      />
      <ServicesGridClient />
      <DetailedServicesBreakdown />
      <SafetyQualitySection />
      <WhyChooseSection />
      <ProcessSection />
      <HighlightsSection />
    </PageShell>
  );
}
