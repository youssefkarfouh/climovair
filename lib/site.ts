// Toutes les informations de l'entreprise sont centralisées ici.
// Modifiez ce fichier pour mettre à jour le site sans toucher aux composants.

export const site = {
  name: "Climovair",
  tagline: "Votre partenaire en solutions techniques",
  values: ["Confort", "Performance", "Durabilité"],
  manager: { name: "Oussama Salib", role: "General Manager" },
  phoneDisplay: "06 61 93 55 67",
  phoneHref: "tel:+212661935567",
  // Vérifiez que ce numéro est bien sur WhatsApp, sinon mettez whatsapp à null.
  whatsapp: "212661935567" as string | null,
  email: "climovair@gmail.com",
  city: "Casablanca, Maroc",
};

export type ServiceId =
  | "climatisation"
  | "ventilation"
  | "plomberie"
  | "electricite"
  | "construction";

export const services: {
  id: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}[] = [
  {
    id: "climatisation",
    title: "Climatisation",
    subtitle: "Installation & Maintenance",
    description:
      "Splits, gainables et systèmes multi-zones, dimensionnés pour votre espace et entretenus pour durer.",
    points: ["Étude de puissance", "Pose & mise en service", "Contrat d'entretien"],
  },
  {
    id: "ventilation",
    title: "Ventilation",
    subtitle: "Étude & Mise en service",
    description:
      "VMC, extraction et renouvellement d'air pour un intérieur sain, silencieux et conforme.",
    points: ["Bilan aéraulique", "Réseaux de gaines", "Équilibrage"],
  },
  {
    id: "plomberie",
    title: "Plomberie",
    subtitle: "Installation & Réparation",
    description:
      "Réseaux d'eau, sanitaires et chauffe-eau : installation neuve, rénovation et dépannage.",
    points: ["Réseaux eau & évacuation", "Sanitaires", "Recherche de fuites"],
  },
  {
    id: "electricite",
    title: "Électricité",
    subtitle: "Installation & Dépannage",
    description:
      "Tableaux, câblage et éclairage réalisés dans les règles de l'art, avec une attention à la sécurité.",
    points: ["Tableaux électriques", "Mise en conformité", "Dépannage"],
  },
  {
    id: "construction",
    title: "Construction",
    subtitle: "Travaux & Aménagement",
    description:
      "Aménagement de locaux, rénovation et second œuvre, coordonnés avec l'ensemble des lots techniques.",
    points: ["Aménagement intérieur", "Rénovation", "Second œuvre"],
  },
];

export const commitments = [
  "Un interlocuteur unique pour tous les corps de métier",
  "Des devis clairs et détaillés, sans surprise",
  "Des équipements de marques reconnues",
  "Un chantier propre et des délais respectés",
];

export const steps = [
  {
    title: "Prise de contact",
    text: "Vous décrivez votre besoin par téléphone ou via le formulaire.",
  },
  {
    title: "Visite & étude",
    text: "Nous évaluons le site et dimensionnons la solution adaptée.",
  },
  {
    title: "Devis détaillé",
    text: "Vous recevez une proposition claire, poste par poste.",
  },
  {
    title: "Réalisation & suivi",
    text: "Installation, mise en service, puis maintenance si besoin.",
  },
];

export const clientTypes = [
  { title: "Particuliers", text: "Appartements et villas" },
  { title: "Bureaux & commerces", text: "Confort des équipes et des clients" },
  { title: "Restauration & hôtellerie", text: "Extraction, froid, sanitaires" },
  { title: "Sites industriels", text: "Ventilation et réseaux techniques" },
];
