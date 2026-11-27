export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  priceNote: string;
  image: string;
  badge?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  source: string;
}

export const STORE_INFO = {
  name: "DsKA Costumes",
  tagline: "L'élégance masculine d'exception à Lomé",
  address: "Agoè Minamadou 1 (Au feu tricolore en face de la station TOTAL)",
  city: "Lomé, Togo",
  phone: "+228 99 40 47 08",
  whatsappUrl: "https://wa.me/22899404708?text=Bonjour%20DsKA%20Costumes,%20je%20souhaite%20obtenir%20des%20renseignements%20sur%20vos%20costumes%20et%20articles.",
  founder: "Monsieur Dominique",
  hours: [
    { day: "Lundi", time: "08:00 – 22:00", open: true },
    { day: "Mardi", time: "08:00 – 22:00", open: true },
    { day: "Mercredi", time: "08:00 – 22:00", open: true },
    { day: "Jeudi", time: "08:00 – 22:00", open: true },
    { day: "Vendredi", time: "08:00 – 22:00", open: true },
    { day: "Samedi", time: "08:00 – 22:00", open: true },
    { day: "Dimanche", time: "Fermé", open: false },
  ]
};

export const COLLECTIONS: ProductItem[] = [
  {
    id: "costumes",
    name: "Costumes Sur-Mesure & Prêt-à-Porter",
    category: "Costumes",
    description: "Ensembles deux et trois pièces confectionnés dans des tissus de prestige. Coupe italienne irréprochable pour mariages, cérémonies et affaires.",
    priceNote: "Sur consultation & essayage",
    image: "/src/assets/images/collection_costumes_1795780114700.jpg",
    badge: "Incontournable"
  },
  {
    id: "chemises",
    name: "Chemises Haut de Gamme",
    category: "Chemises",
    description: "Chemises en coton italien pur, infroissables, cols renforcés et finitions soignées pour un tombé parfait sous veste ou en solo.",
    priceNote: "En boutique",
    image: "/src/assets/images/collection_shirts_1795780114094.jpg",
    badge: "Tissu Pur Coton"
  },
  {
    id: "chaussures",
    name: "Chaussures de Ville en Cuir",
    category: "Chaussures",
    description: "Derbies, richelieus et mocassins en cuir véritable patiné à la main. Élégance et confort absolu pour les grands événements.",
    priceNote: "En boutique",
    image: "/src/assets/images/collection_shoes_1795780114236.jpg",
    badge: "Cuir Véritable"
  },
  {
    id: "pantalons-kaki",
    name: "Pantalons & Kaki de Luxe",
    category: "Pantalons & Kaki",
    description: "Pantalons habillés, chinos de haute qualité et ensembles safari d'exception pour un style affirmé et distingué.",
    priceNote: "En boutique",
    image: "/src/assets/images/hero_mens_suit_1795780114159.jpg"
  },
  {
    id: "accessoires",
    name: "Cravates, Nœuds Papillon & Montres",
    category: "Accessoires",
    description: "Soie italienne raffinée, boutons de manchette, pochettes assorties et montres de prestige pour parfaire votre tenue.",
    priceNote: "En boutique",
    image: "/src/assets/images/collection_shirts_1795780114094.jpg"
  },
  {
    id: "safari-debardeurs",
    name: "Ensembles Safari & Débardeurs",
    category: "Safari & Casual Chic",
    description: "Pépites rares et tenues safari haut de gamme pour les gentlemen exigeants lors de toutes leurs occasions.",
    priceNote: "En boutique",
    image: "/src/assets/images/store_interior_1795780114620.jpg"
  }
];

export const PILLARS = [
  {
    number: "01",
    title: "Tissus d'Exception",
    description: "Sélection rigoureuse des meilleures matières premières (laine vierge, coton italien, soie) pour un confort et une tenue irréprochables."
  },
  {
    number: "02",
    title: "Conseil Personnalisé",
    description: "Monsieur Dominique et son équipe vous accueillent avec professionnalisme pour vous guider vers la coupe et le style parfaits."
  },
  {
    number: "03",
    title: "Retouches sur Place",
    description: "Ajustements sur-mesure réalisés par des tailleurs qualifiés pour que chaque vêtement épouse votre morphologie à la perfection."
  },
  {
    number: "04",
    title: "Expérience VIP",
    description: "Un cadre luxueux, chaleureux et discret à Agoè Minamadou 1 pour prendre le temps de choisir vos tenues de mariage ou de bureau."
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Azima Guegue",
    rating: 5,
    date: "Il y a 3 mois",
    content: "Je suis très satisfait de mon expérience chez DSKA Costumes. J’y ai acheté un costume ainsi que des accessoires, et je suis vraiment impressionné par la qualité des produits et le professionnalisme de l’équipe. L’accueil est chaleureux, les conseils sont personnalisés. Je recommande vivement !",
    source: "Google Avis"
  },
  {
    id: "rev-2",
    author: "Eugenie Gbedjame",
    rating: 5,
    date: "Il y a un an",
    content: "Boutique luxueuse avec une qualité exceptionel des articles. De passage j’ai payé un ensemble costume pour offrir à mon PAPA à l’occasion de son anniversaire. Il a kifé grave. Le meilleur à Lomé à mon avis !",
    source: "Google Avis"
  },
  {
    id: "rev-3",
    author: "Alphonse Kwuas",
    rating: 5,
    date: "Il y a 4 ans",
    content: "Merci Monsieur Dominique pour votre accueil et mes remerciements à votre charmante équipe qui m'a donné un bon conseil pour le choix de mon Costume de Mariage. Je recommande cette boutique de vêtements sans aucun regret.",
    source: "Google Avis"
  }
];

export const GALLERY_IMAGES = [
  {
    url: "/src/assets/images/hero_mens_suit_1795780114159.jpg",
    title: "Costume trois pièces sur-mesure",
    category: "Costumes"
  },
  {
    url: "/src/assets/images/store_interior_1795780114620.jpg",
    title: "Ambiance feutrée de la boutique à Agoè",
    category: "Boutique"
  },
  {
    url: "/src/assets/images/collection_costumes_1795780114700.jpg",
    title: "Sélection de vestes de cérémonie",
    category: "Prêt-à-porter"
  },
  {
    url: "/src/assets/images/collection_shirts_1795780114094.jpg",
    title: "Chemises et cravates en soie italienne",
    category: "Accessoires"
  },
  {
    url: "/src/assets/images/collection_shoes_1795780114236.jpg",
    title: "Souliers de ville en cuir véritable",
    category: "Chaussures"
  }
];
