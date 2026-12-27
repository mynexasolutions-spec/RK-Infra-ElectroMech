"use client";

import React, { useState, createContext, useContext } from "react";
import { Header } from "./Header";
import { CtaAndFooter } from "./CtaAndFooter";
import { ContactModal } from "./ContactModal";

const ContactContext = createContext<(preselectedService?: string) => void>(
  () => {}
);

export function useOpenContact() {
  return useContext(ContactContext);
}

export function PageShell({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);

  const openContact = (service?: string) => {
    setPreselectedService(service);
    setContactOpen(true);
  };

  return (
    <ContactContext.Provider value={openContact}>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1">{children}</main>

        <CtaAndFooter />

        {contactOpen && (
          <ContactModal
            key={preselectedService ?? "default"}
            initialService={preselectedService}
            onClose={() => setContactOpen(false)}
          />
        )}
      </div>
    </ContactContext.Provider>
  );
}
