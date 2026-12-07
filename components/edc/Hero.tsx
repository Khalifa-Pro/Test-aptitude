import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";

type HeroProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function Hero({ title, subtitle, ctaLabel, ctaHref, imageSrc = "/images/hero.svg", imageAlt = "Établi d'ébéniste avec des outils à main" }: HeroProps) {
  return (
    <section className="bg-brand-600 py-14">
      <Container className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-500 sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 max-w-prose text-lg text-brand-50">{subtitle}</p>
          <Link
            href={ctaHref}
            className="mt-8 inline-block rounded-md bg-brand-100 px-6 py-3 font-semibold text-white hover:bg-brand-500"
          >
            {ctaLabel}
          </Link>
        </div>
        <Image src={imageSrc} alt={imageAlt} width={800} height={600} priority className="h-auto w-full rounded-lg" />
      </Container>
    </section>
  );
}
