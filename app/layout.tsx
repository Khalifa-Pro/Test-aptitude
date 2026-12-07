import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/edc/Header";
import { Footer } from "@/components/edc/Footer";
import { client } from "@/data/client";

export const metadata: Metadata = {
  title: { default: `${client.name} – ${client.tagline}`, template: `%s – ${client.name}` },
  description: "Ébénisterie sur mesure, restauration de meubles et agencement à Lyon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
