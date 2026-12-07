// TODO (exercice) : assembler la page d'accueil avec les sections de components/edc

import { CallToAction } from "@/components/edc/CallToAction";
import { Hero } from "@/components/edc/Hero";
import { ServicesGrid } from "@/components/edc/ServicesGrid";
import { Testimonials } from "@/components/edc/Testimonials";
import { services, testimonials } from "@/data/client";

// Ordre attendu : Hero, ServicesGrid (3 services), Testimonials, CallToAction.
export default function HomePage() {
  return (
    <div className="px-4 py-20 text-center text-muted">
      <Hero
        title="L'art de créer des meubles uniques"
        subtitle="Découvrez notre savoir-faire artisanal et nos créations sur mesure."
        ctaLabel="Découvrir nos services"
        ctaHref="/services"
        imageSrc="/images/hero.svg"
        imageAlt="Atelier d'ébénisterie"
      />
      <ServicesGrid
        heading="Nos services"
        intro="Découvrez nos prestations et notre savoir-faire artisanal."
        items={services}
      />
      <Testimonials
        heading="Testimonials"
        items={testimonials}
      />
      <CallToAction
        title="En savoir plus"
        text="En savoir plus"
        label="En savoir plus"
        href="/contact"
      />
    </div>
  );
}
