export type Product = {
  slug: string;
  name: string;
  brand: string;
  collection: string;
  image: string;
  price: number;
  year: string;
  condition: string;
  availability: string;
  reference: string;
  intro: string;
  note: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  highlights: string[];
};

export const products: Product[] = [
  {
    slug: "rolex-daytona",
    name: "Rolex Daytona",
    brand: "Rolex",
    collection: "Daytona",
    image: "/images/collection-daytona.png",
    price: 34900,
    year: "2023",
    condition: "Excellent état",
    availability: "Disponible immédiatement",
    reference: "Cosmograph Daytona · cadran noir",
    intro: "Chronographe iconique en acier, sélectionné pour son équilibre entre liquidité, désirabilité et présence au poignet.",
    note: "Chronographe iconique · acier & cadran noir",
    description:
      "Une pièce de sport-chic pensée pour les collectionneurs qui recherchent un classique immédiatement reconnaissable, contrôlé et prêt à être présenté en rendez-vous privé.",
    specs: [
      { label: "Boîtier", value: "Acier Oystersteel 40 mm" },
      { label: "Cadran", value: "Noir, compteurs contrastés" },
      { label: "Mouvement", value: "Chronographe automatique" },
      { label: "Bracelet", value: "Acier intégré" },
      { label: "Set", value: "Boîte, papiers, certificat" }
    ],
    highlights: ["Pièce très liquide", "Authentification complète", "Garantie maison 12 mois"]
  },
  {
    slug: "patek-philippe-nautilus",
    name: "Patek Philippe Nautilus",
    brand: "Patek Philippe",
    collection: "Nautilus",
    image: "/images/collection-nautilus.png",
    price: 92000,
    year: "2021",
    condition: "Très bel état",
    availability: "Sur rendez-vous",
    reference: "Nautilus · bracelet intégré",
    intro: "Icône absolue de l’horlogerie contemporaine, recherchée pour sa rareté, sa ligne et sa tenue de valeur.",
    note: "Bracelet intégré · rareté contemporaine",
    description:
      "Une Nautilus s’acquiert autant pour son dessin que pour son statut. Notre sélection privilégie les exemplaires complets, nets et cohérents au marché international.",
    specs: [
      { label: "Boîtier", value: "Acier 40 mm" },
      { label: "Cadran", value: "Noir texturé" },
      { label: "Mouvement", value: "Automatique manufacture" },
      { label: "Bracelet", value: "Acier intégré" },
      { label: "Set", value: "Full set disponible" }
    ],
    highlights: ["Allocation rare", "Full set contrôlé", "Présentation salon privé"]
  },
  {
    slug: "audemars-piguet-royal-oak",
    name: "Audemars Piguet Royal Oak",
    brand: "Audemars Piguet",
    collection: "Royal Oak",
    image: "/images/collection-royal-oak.png",
    price: 48500,
    year: "2022",
    condition: "Excellent état",
    availability: "Disponible immédiatement",
    reference: "Royal Oak · lunette octogonale",
    intro: "Architecture horlogère, finitions brossées et cadran géométrique : une signature forte pour collection exigeante.",
    note: "Boîtier octogonal · lignes architecturales",
    description:
      "La Royal Oak reste l’une des plus grandes ruptures esthétiques de la haute horlogerie. Cet exemplaire concentre les codes essentiels : acier, bracelet intégré, précision des arêtes.",
    specs: [
      { label: "Boîtier", value: "Acier 41 mm" },
      { label: "Cadran", value: "Noir motif grande tapisserie" },
      { label: "Mouvement", value: "Automatique" },
      { label: "Bracelet", value: "Acier brossé et poli" },
      { label: "Set", value: "Boîte et papiers" }
    ],
    highlights: ["Design légendaire", "Finitions inspectées", "Très forte demande"]
  },
  {
    slug: "richard-mille-rm-035",
    name: "Richard Mille RM 035",
    brand: "Richard Mille",
    collection: "RM 035",
    image: "/images/collection-rm035.png",
    price: 265000,
    year: "2020",
    condition: "État collection",
    availability: "Disponibilité confidentielle",
    reference: "RM 035 · squelette technique",
    intro: "Haute performance, architecture tonneau et mouvement ajouré : une pièce radicale pour collectionneur averti.",
    note: "Squelette technique · haute performance",
    description:
      "La RM 035 appartient à un univers de matériaux avancés, de légèreté et de design technique. La présentation se fait uniquement sur rendez-vous qualifié.",
    specs: [
      { label: "Boîtier", value: "Tonneau technique" },
      { label: "Cadran", value: "Squelette" },
      { label: "Mouvement", value: "Mécanique haute performance" },
      { label: "Bracelet", value: "Caoutchouc noir" },
      { label: "Set", value: "Dossier complet sur demande" }
    ],
    highlights: ["Pièce confidentielle", "Rendez-vous qualifié", "Sourcing international"]
  },
  {
    slug: "vacheron-constantin-overseas",
    name: "Vacheron Constantin Overseas",
    brand: "Vacheron Constantin",
    collection: "Overseas",
    image: "/images/collection-overseas.png",
    price: 36900,
    year: "2024",
    condition: "Comme neuf",
    availability: "Disponible immédiatement",
    reference: "Overseas · acier intégré",
    intro: "Élégance sportive, finitions genevoises et polyvalence rare dans une montre de voyage contemporaine.",
    note: "Voyage, finesse et tradition genevoise",
    description:
      "L’Overseas séduit par son équilibre : assez sport pour le quotidien, assez raffinée pour un salon privé, avec une vraie profondeur horlogère.",
    specs: [
      { label: "Boîtier", value: "Acier 41 mm" },
      { label: "Cadran", value: "Noir laqué" },
      { label: "Mouvement", value: "Automatique manufacture" },
      { label: "Bracelet", value: "Acier, boucle déployante" },
      { label: "Set", value: "Full set récent" }
    ],
    highlights: ["Full set récent", "Excellent rapport rareté/prix", "Contrôle maison"]
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(price);
}
