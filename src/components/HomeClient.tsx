"use client";

import React from "react";
import { PageShell, useOpenContact } from "./PageShell";
import { HeroSection } from "./HeroSection";
import { StatsStrip } from "./StatsStrip";
import { ServicesSection } from "./ServicesSection";
import { AboutSection } from "./AboutSection";
import { ClientsSection } from "./ClientsSection";
import { HighlightsSection } from "./HighlightsSection";
import { TeamSection } from "./TeamSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { ProcessSection } from "./ProcessSection";

function HomeSections() {
  const openContact = useOpenContact();

  return (
    <>
      <HeroSection />
      <StatsStrip />
      <ServicesSection onOpenContact={openContact} />
      <AboutSection />
      <ClientsSection />
      <HighlightsSection initialLimit={8} />
      <TeamSection />
      <WhyChooseSection />
      <ProcessSection />
    </>
  );
}

export function HomeClient() {
  return (
    <PageShell>
      <HomeSections />
    </PageShell>
  );
}
