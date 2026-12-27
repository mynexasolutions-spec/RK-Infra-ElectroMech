import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { ClientsSection } from "@/components/ClientsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { StatsStrip } from "@/components/StatsStrip";
import { HighlightsSection } from "@/components/HighlightsSection";
import { GeographicFootprintSection } from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Clients & Experience | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "Trusted by leading EPCs and industrial clients across India, Kuwait, Qatar, and Tanzania.",
};

export default function ClientsPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="India & Overseas Track Record"
        title="Clients"
        description="Successfully executed works for leading enterprises across India, the Middle East, and Africa."
      />
      <StatsStrip />
      <ClientsSection />
      <GeographicFootprintSection />
      <WhyChooseSection />
      <HighlightsSection />
    </PageShell>
  );
}
