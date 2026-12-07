import type { Metadata } from "next";
import { Container } from "@/components/edc/Container";
import { client } from "@/data/client";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="py-14 bg-brand-900">
      <h1 className="text-3xl font-bold text-brand-500">Contact</h1>
      <h1 className="mt-2 text-xl text-brand-50">Parlons de votre projet</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <form action="#" method="post" className="space-y-5">
          <div>
            <label htmlFor="nom" className="block text-sm font-medium">Nom</label>
            <input id="nom" name="nom" type="text" required autoComplete="name"
              className="mt-1 w-full rounded-md border border-brand-100 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">E-mail</label>
            <input id="email" name="email" type="email" required autoComplete="email"
              className="mt-1 w-full rounded-md border border-brand-100 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="tel" className="block text-sm font-medium">Téléphone</label>
            <input name="telephone" id="tel" type="tel" autoComplete="tel"
              className="mt-1 w-full rounded-md border border-brand-100 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={5} required
              className="mt-1 w-full rounded-md border border-brand-100 px-3 py-2" />
          </div>
          <button type="submit" className="rounded-md bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-100">
            Envoyer
          </button>
        </form>

        <div className="space-y-4 text-sm">
          <p className="text-brand-50">Réponse sous 48 h ouvrées.</p>
          <p>{client.address}</p>
          <p>{client.hours}</p>
          <p>
            <a className="text-brand-500 underline" href="mailto:contact@atelier-mbaye.exemple">{client.email}</a>
          </p>
          <p>
            <a className="text-brand-500 underline" href="tel:+3304780000">{client.phone}</a>
          </p>
          <img src="/images/map.svg" width={600} height={300} className="h-auto w-full rounded-lg" />
        </div>
      </div>
    </Container>
  );
}
