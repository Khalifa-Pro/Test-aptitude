import Link from "next/link";
import { Container } from "./Container";

type CallToActionProps = { title: string; text: string; label: string; href: string };

export function CallToAction({ title, text, label, href }: CallToActionProps) {
  return (
    <section className="py-14">
      <Container>
        <div className="rounded-xl bg-brand-600 px-6 py-10 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-brand-500 sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-prose text-brand-50">{text}</p>
          <Link href={href} className="mt-6 inline-block rounded-md bg-brand-100 px-6 py-3 font-semibold text-white hover:bg-brand-500">
            {label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
