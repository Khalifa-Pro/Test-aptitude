import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

// TODO (exercice) : titre + ServicesGrid (6 services) + CallToAction.
export default function ServicesPage() {
  return (
    <div className="px-4 py-20 text-center text-muted">
      Page Services à assembler.
    </div>
  );
}
