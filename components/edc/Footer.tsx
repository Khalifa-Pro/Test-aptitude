import { Container } from "./Container";
import { client } from "@/data/client";

export function Footer() {
  return (
    <footer className="mx-auto text-center mt-16 bg-brand-900 text-brand-50">
      <Container className="grid gap-6 py-10 sm:grid-cols-2">
        <div>
          <p className="text-lg font-bold text-brand-500">{client.name}</p>
          <p className="mt-1 text-sm text-brand-50">{client.tagline}</p>
        </div>
        <address className="text-sm not-italic text-brand-50">
          <p>{client.address}</p>
          <p>{client.hours}</p>
          <p>
            <a className="underline" href={`mailto:${client.email}`}>{client.email}</a>
          </p>
        </address>
      </Container>
    </footer>
  );
}
