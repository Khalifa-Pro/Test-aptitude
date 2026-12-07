import { Container } from "./Container";

type Testimonial = { quote: string; author: string; place: string };

export function Testimonials({ heading, items }: { heading: string; items: Testimonial[] }) {
  return (
    <section className="bg-brand-600 py-14">
      <Container>
        <h2 className="text-2xl font-bold text-brand-500 sm:text-3xl">{heading}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.author} className="rounded-lg bg-surface p-6">
              <blockquote className="text-brand-50">{t.quote}</blockquote>
              {/* eslint-disable-next-line */}
              <figcaption className="mt-4 text-sm" style={{ color: "#9aa5b1" }}>
                {t.author}, {t.place}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
