# Atelier Mbaye & Fils – site vitrine (exercice)

Next.js (App Router, TypeScript) + Tailwind CSS v4. Contenu entièrement fictif.

## Démarrage

```bash
pnpm install
pnpm dev        # si Next.js propose une mise à jour : « Skip »
pnpm build && pnpm start   # pour mesurer Lighthouse
pnpm lint       # vérification TypeScript
```

## Cahier des charges fictif

Client : Atelier Mbaye & Fils, ébéniste à Lyon. Site de 3 pages.

Palette à appliquer dans `app/globals.css` (bloc `@theme`) :

| Rôle | Couleur |
|---|---|
| Principale | `#7A4B2A` |
| Secondaire | `#E8D9C3` |
| Accent | `#C8A24A` |
| Texte | `#241B14` |
| Fond | `#FBF7F0` |

Les variables `brand-50/100/500/600/900`, `accent`, `ink`, `surface`, `muted` doivent être redéfinies à partir de ces couleurs (déclinez les nuances de la principale ; vérifiez les contrastes).

Travail :

1. Appliquer la palette (aucun hex hors du thème).
2. Assembler l'accueil : Hero + ServicesGrid (3 services) + Testimonials + CallToAction.
3. Assembler Services : titre + ServicesGrid (6 services) + CallToAction.
4. Auditer la page Contact : lister puis corriger les défauts.
5. Metadata propre à chaque page, responsive 375 / 768 / 1280 px.
6. Lighthouse sur chaque page en build de production, viser ≥ 90.
7. PR + compte rendu.

## Arborescence

- `app/` pages et layout, `globals.css` (thème)
- `components/edc/` bibliothèque de sections
- `data/client.ts` contenu du client
- `DEFAUTS-CONTACT.md` corrigé (à ouvrir à la fin)
"# Test-aptitude" 
