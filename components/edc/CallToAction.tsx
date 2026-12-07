import Link from "next/link";
import { Container } from "./Container";

type CallToActionProps = { title: string; text: string; label: string; href: string };

export function CallToAction({ title, text, label, href }: CallToActionProps) {
  return (
    <section className="py-14">
      <Container>
        <div className="rounded-xl bg-brand-900 px-6 py-10 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-prose text-brand-100">{text}</p>
          <Link href={href} className="mt-6 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-ink hover:opacity-90">
            {label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
