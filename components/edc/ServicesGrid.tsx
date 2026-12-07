import { Container } from "./Container";
import type { Service } from "@/data/client";

type ServicesGridProps = {
  heading: string;
  intro?: string;
  items: Service[];
};

export function ServicesGrid({ heading, intro, items }: ServicesGridProps) {
  return (
    <section className="py-14">
      <Container>
        <h2 className="text-2xl font-bold text-brand-500 sm:text-3xl">{heading}</h2>
        {intro && <p className="mx-auto text-center mt-3 max-w-prose text-brand-50">{intro}</p>}
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <li key={s.title} className="rounded-lg border border-brand-100 p-6 bg-white">
              <span aria-hidden="true" className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-900">
                {s.title.charAt(0)}
              </span>
              <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-brand-50">{s.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
