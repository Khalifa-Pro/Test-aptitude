// Contenu fictif du client. Modifiez ici plutôt que dans les composants.
export const client = {
  name: "Atelier Mbaye & Fils",
  tagline: "Ébénisterie sur mesure à Lyon",
  email: "contact@atelier-mbaye.example",
  phone: "04 78 00 00 00",
  address: "12 rue des Teinturiers, 69003 Lyon",
  hours: "Du lundi au vendredi, 8 h - 18 h",
};

export type Service = {
  title: string;
  description: string;
  icon: "table" | "wardrobe" | "restore" | "stairs" | "kitchen" | "door";
};

export const services: Service[] = [
  { title: "Mobilier sur mesure", description: "Tables, bibliothèques et bureaux dessinés pour votre pièce, de l'esquisse à la pose.", icon: "table" },
  { title: "Dressings et placards", description: "Rangements ajustés au millimètre, y compris sous pente et dans les alcôves.", icon: "wardrobe" },
  { title: "Restauration", description: "Remise en état de meubles anciens : décapage, réparation, finition à la cire ou à l'huile.", icon: "restore" },
  { title: "Escaliers", description: "Création et rénovation d'escaliers en chêne, frêne ou noyer.", icon: "stairs" },
  { title: "Cuisines", description: "Façades, plans de travail et caissons réalisés dans notre atelier.", icon: "kitchen" },
  { title: "Portes et menuiseries", description: "Portes intérieures, cadres et boiseries assortis à votre intérieur.", icon: "door" },
];

export const testimonials = [
  { quote: "Une bibliothèque qui épouse parfaitement notre mur biscornu. Livraison dans les délais annoncés.", author: "Claire D.", place: "Lyon 6e" },
  { quote: "La commode de ma grand-mère a retrouvé son éclat. Le devis était clair et respecté.", author: "Mamadou S.", place: "Villeurbanne" },
  { quote: "Un escalier magnifique et un chantier propre. Je recommande sans hésiter.", author: "Hélène P.", place: "Caluire" },
];
