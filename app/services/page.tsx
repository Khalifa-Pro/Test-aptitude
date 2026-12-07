import { ServicesGrid } from "@/components/edc/ServicesGrid";
import { services } from "@/data/client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

// TODO (exercice) : titre + ServicesGrid (6 services) + CallToAction.
export default function ServicesPage() {
  return (
    <div className="px-4 py-20 bg-brand-900 text-center text-muted">
      <ServicesGrid
        heading="Nos services"
        intro="Découvrez nos prestations et notre savoir-faire artisanal."
        items={services}
      />
    </div>
  );
}
