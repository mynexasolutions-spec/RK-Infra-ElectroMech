import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageBanner } from "@/components/PageBanner";
import { ServiceDetailActions } from "@/components/ServiceDetailActions";
import { ProcessSection } from "@/components/ProcessSection";
import { ClientsSection } from "@/components/ClientsSection";
import { SafetyQualitySection } from "@/components/SubpageSections";
import { SERVICES } from "@/data/siteData";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ id: service.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[id]">): Promise<Metadata> {
  const { id } = await params;
  const service = SERVICES.find((item) => item.id === id);
  if (!service) {
    return { title: "Service | RK INFRA ELECTROMECH PRIVATE LIMITED" };
  }
  return {
    title: `${service.title} | RK INFRA ELECTROMECH PRIVATE LIMITED`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[id]">) {
  const { id } = await params;
  const service = SERVICES.find((item) => item.id === id);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((item) => item.id !== service.id);

  return (
    <PageShell>
      <PageBanner
        eyebrow="Service Scope"
        title={service.title}
        description={service.summary}
        parentHref="/services"
        parentLabel="Services"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-xl border border-neutral-200">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d91424]">
                Execution Capabilities
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-neutral-950">
                {service.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600">
                {service.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {service.scope.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-800"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#d91424] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ServiceDetailActions serviceTitle={service.title} />
            </div>
          </div>
        </div>
      </section>

      <SafetyQualitySection />
      <ProcessSection />
      <ClientsSection />

      {/* Explore Other Services */}
      <section className="bg-[#f5f6f8] py-14 sm:py-16 border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-950 mb-6">
            Explore Other Engineering Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="group bg-white rounded-xl border border-neutral-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={other.image}
                    alt={other.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm text-neutral-950 group-hover:text-[#d91424] transition-colors">
                    {other.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#d91424] shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
