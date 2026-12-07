# Corrigé des défauts de la page Contact (ne lisez ce fichier qu'APRÈS votre audit)

1. Deux `<h1>` dans la page.
2. Le champ « Téléphone » n'a pas de `<label htmlFor>` (simple `<span>`, pas d'`id`).
3. Le champ e-mail est en `type="text"` au lieu de `type="email"`.
4. Texte « Réponse sous 48 h ouvrées » en couleur codée en dur (#b8c2cc) : contraste insuffisant et hex hors thème.
5. Lien `mailto:` avec une adresse différente de `client.email`, et lien `tel:` tronqué.
6. Image de la carte sans attribut `alt`, et balise `<img>` au lieu de `next/image` (optimisation perdue).
7. Dans `Testimonials.tsx` : couleur codée en dur (#9aa5b1), faible contraste, et commentaire eslint qui masque le problème.
8. Formulaire sans traitement réel (`action="#"`) : à signaler dans le compte rendu.
