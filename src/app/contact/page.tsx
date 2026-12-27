import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { ContactPageClient } from "@/components/ContactPageClient";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { GeographicFootprintSection } from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Contact Us | RK INFRA ELECTROMECH PRIVATE LIMITED",
  description:
    "Contact RK INFRA ELECTROMECH PRIVATE LIMITED for EPC project inquiries, tenders, or manpower requirements.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Us"
        description="For project inquiries, tenders, or domestic and overseas manpower requirements, call, WhatsApp, or send us an inquiry."
      />
      <ContactPageClient />
      <GeographicFootprintSection />
      <WhyChooseSection />
      <ProcessSection />
    </PageShell>
  );
}
