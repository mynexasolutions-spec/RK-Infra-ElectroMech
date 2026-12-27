import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "RK INFRA ELECTROMECH PRIVATE LIMITED | Reliable EPC, Infrastructure & Overseas Manpower Solutions",
  description:
    "RK INFRA ELECTROMECH PRIVATE LIMITED (CIN: U43210BR2026PTC090277) — End-to-end Electrical Works (Solar & Power Plants), Turnkey Civil & Structural Infrastructure, and Skilled & Unskilled Manpower Supply across India and overseas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-neutral-900 selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
