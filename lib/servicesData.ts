export type IconName = 
  | 'Home'
  | 'Droplets'
  | 'Shield'
  | 'Paintbrush'
  | 'UtensilsCrossed'
  | 'Sparkles'
  | 'Wrench'
  | 'Layers'

export interface Service {
  id: string
  slug: string
  icon: IconName
  title: string
  description: string
  details?: {
    interior?: string
    exterior?: string
    aspect?: string
    application?: string
  }
  images: string[]
  color: string
  fullDescription?: string
  features?: string[]
}

export const services: Service[] = [
  {
    id: '1',
    slug: 'amenagement-interieur-exterieur',
    icon: 'Home',
    title: 'Aménagement Intérieur et Extérieur',
    description:
      'Réhamena conçoit et réalise des espaces esthétiques, fonctionnels et personnalisés, que ce soit à l\'intérieur ou à l\'extérieur.',
    details: {
      interior: 'Pose de revêtement sol, murs, éclairage, rangements sur mesure',
      exterior: 'Terrasses, clôtures, habillage des façades et espaces verts',
    },
    images: [
      '/images/services/amenagement-interieur-exterieur/image1.jpg',
      '/images/services/amenagement-interieur-exterieur/image2.jpg',
      '/images/services/amenagement-interieur-exterieur/image3.jpg',
      '/images/services/amenagement-interieur-exterieur/image4.jpg',
      '/images/services/amenagement-interieur-exterieur/image5.jpg',
    ],
    color: 'from-blue-500 to-cyan-500',
    fullDescription:
      'Notre expertise en aménagement intérieur et extérieur vous permet de transformer vos espaces selon vos besoins et votre style. Nous combinons esthétique moderne et fonctionnalité pour créer des environnements uniques et personnalisés.',
    features: [
      'Conception sur mesure',
      'Matériaux de qualité',
      'Équipe expérimentée',
      'Respect des délais',
      'Suivi personnalisé',
    ],
  },
  {
    id: '2',
    slug: 'resine-epoxy-beton-cire',
    icon: 'Droplets',
    title: 'Résine Epoxy & Béton Ciré',
    description:
      'Revêtement lisse, résistant aux chocs et à l\'humidité, idéal pour les garages, bureaux, cuisines, surfaces industrielles.',
    details: {
      aspect: 'Aspect minéral et contemporain, personnalisable en couleur et finition',
      application: 'S\'applique sur carrelage, béton ou bois',
    },
    images: [
      '/images/services/resine-epoxy-beton-cire/image1.jpg',
      '/images/services/resine-epoxy-beton-cire/image2.jpg',
      '/images/services/resine-epoxy-beton-cire/image3.jpg',
      '/images/services/resine-epoxy-beton-cire/image4.jpg',
      '/images/services/resine-epoxy-beton-cire/image5.jpg',
    ],
    color: 'from-purple-500 to-pink-500',
    fullDescription:
      'Les revêtements en résine époxy et béton ciré offrent une solution moderne et durable pour vos sols. Résistants, faciles d\'entretien et esthétiques, ils s\'adaptent à tous les styles de décoration.',
    features: [
      'Résistance aux chocs',
      'Imperméable',
      'Facile d\'entretien',
      'Personnalisable',
      'Longue durée de vie',
    ],
  },
  {
    id: '3',
    slug: 'etancheite',
    icon: 'Shield',
    title: 'Étanchéité',
    description:
      'L\'étanchéité vise à empêcher l\'eau, l\'air ou la vapeur de pénétrer dans un bâtiment. Elle protège les structures contre les infiltrations et l\'humidité.',
    images: [
      '/images/services/etancheite/image1.jpg',
      '/images/services/etancheite/image2.jpg',
      '/images/services/etancheite/image3.jpg',
      '/images/services/etancheite/image4.jpg',
      '/images/services/etancheite/image5.jpg',
      '/images/services/etancheite/image6.jpg',
    ],
    color: 'from-green-500 to-emerald-500',
    fullDescription:
      'L\'étanchéité est essentielle pour protéger votre bâtiment contre les infiltrations d\'eau, l\'humidité et les dégâts structurels. Nous utilisons des techniques modernes et des matériaux de qualité pour garantir une protection durable.',
    features: [
      'Protection complète',
      'Matériaux certifiés',
      'Application professionnelle',
      'Garantie qualité',
      'Intervention rapide',
    ],
  },
  {
    id: '4',
    slug: 'traitement-facade',
    icon: 'Wrench',
    title: 'Traitement de Façade',
    description:
      'Le traitement de façade vise à nettoyer, réparer et protéger les murs extérieurs d\'un bâtiment. Il permet de prévenir les dégradations, d\'améliorer l\'apparence et de renforcer la durabilité des façades.',
    images: [
      '/images/services/traitement-facade/image1.jpg',
      '/images/services/traitement-facade/image2.jpg',
      '/images/services/traitement-facade/image3.jpg',
      '/images/services/traitement-facade/image4.jpg',
      '/images/services/traitement-facade/image5.jpg',
      '/images/services/traitement-facade/image6.jpg',
    ],
    color: 'from-orange-500 to-red-500',
    fullDescription:
      'Le traitement de façade est crucial pour maintenir l\'intégrité et l\'apparence de votre bâtiment. Nous proposons des solutions complètes de nettoyage, réparation et protection pour préserver votre façade dans le temps.',
    features: [
      'Nettoyage professionnel',
      'Réparation des fissures',
      'Protection durable',
      'Amélioration esthétique',
      'Entretien préventif',
    ],
  },
  {
    id: '5',
    slug: 'cuisine-equipee-dressing',
    icon: 'UtensilsCrossed',
    title: 'Cuisine Équipée et Dressing',
    description:
      'Nous créons des cuisines et des dressings personnalisés, en plaçant nos clients au cœur de nos préoccupations. Adaptés à vos envies, votre vie, vos besoins et votre budget.',
    images: [
      '/images/services/cuisine-equipee-dressing/image1.jpg',
      '/images/services/cuisine-equipee-dressing/image2.jpg',
      '/images/services/cuisine-equipee-dressing/image3.jpg',
      '/images/services/cuisine-equipee-dressing/image4.jpg',
      '/images/services/cuisine-equipee-dressing/image5.jpg',
      '/images/services/cuisine-equipee-dressing/image6.jpg',
    ],
    color: 'from-pink-500 to-rose-500',
    fullDescription:
      'Créer une cuisine ou un dressing sur mesure, c\'est transformer votre espace selon votre style de vie. Nous concevons des espaces fonctionnels, esthétiques et parfaitement adaptés à vos besoins quotidiens.',
    features: [
      'Design personnalisé',
      'Optimisation de l\'espace',
      'Matériaux de qualité',
      'Installation professionnelle',
      'Conseil en aménagement',
    ],
  },
  {
    id: '6',
    slug: 'peinture-interieure',
    icon: 'Paintbrush',
    title: 'Peinture Intérieure',
    description:
      'La peinture intérieure permet de décorer, protéger et rafraîchir les murs. Elle joue un rôle esthétique important tout en contribuant à l\'ambiance et à la luminosité.',
    images: [
      '/images/services/peinture-interieure/image1.jpg',
      '/images/services/peinture-interieure/image2.jpg',
      '/images/services/peinture-interieure/image3.jpg',
      '/images/services/peinture-interieure/image4.jpg',
      '/images/services/peinture-interieure/image5.jpg',
      '/images/services/peinture-interieure/image6.jpg',
    ],
    color: 'from-yellow-500 to-orange-500',
    fullDescription:
      'La peinture intérieure est l\'un des moyens les plus efficaces de transformer rapidement un espace. Nous utilisons des peintures de qualité et des techniques professionnelles pour un rendu parfait et durable.',
    features: [
      'Préparation soignée',
      'Peintures écologiques',
      'Finition impeccable',
      'Respect des délais',
      'Conseil en couleurs',
    ],
  },
  {
    id: '7',
    slug: 'nettoyage-general-quotidien',
    icon: 'Sparkles',
    title: 'Nettoyage Général et Quotidien',
    description:
      'Le nettoyage général et quotidien assure l\'entretien régulier des espaces pour maintenir propreté, hygiène et confort au quotidien.',
    images: [
      '/images/services/nettoyage-general-quotidien/image1.jpg',
      '/images/services/nettoyage-general-quotidien/image2.jpg',
      '/images/services/nettoyage-general-quotidien/image3.jpg',
      '/images/services/nettoyage-general-quotidien/image4.jpg',
      '/images/services/nettoyage-general-quotidien/image5.jpg',
      '/images/services/nettoyage-general-quotidien/image6.jpg',
    ],
    color: 'from-cyan-500 to-blue-500',
    fullDescription:
      'Un espace propre et bien entretenu est essentiel pour votre bien-être et celui de vos proches. Nous proposons des services de nettoyage réguliers et ponctuels adaptés à vos besoins.',
    features: [
      'Nettoyage approfondi',
      'Produits écologiques',
      'Équipe formée',
      'Flexibilité horaire',
      'Service personnalisé',
    ],
  },
  {
    id: '8',
    slug: 'faux-plancher-technique',
    icon: 'Layers',
    title: 'Faux Plancher Technique',
    description:
      'Installation de faux planchers techniques pour optimiser la gestion des câbles, réseaux et systèmes techniques dans vos espaces professionnels et industriels.',
    details: {
      aspect: 'Solution modulaire et adaptable pour tous types d\'espaces',
      application: 'Bureaux, salles serveurs, centres de données, espaces industriels',
    },
    images: [
      '/images/services/faux-plancher-technique/image1.jpg',
      '/images/services/faux-plancher-technique/image2.jpg',
      '/images/services/faux-plancher-technique/image3.jpg',
      '/images/services/faux-plancher-technique/image4.jpg',
      '/images/services/faux-plancher-technique/image5.jpg',
      '/images/services/faux-plancher-technique/image6.jpg',
    ],
    color: 'from-indigo-500 to-purple-500',
    fullDescription:
      'Le faux plancher technique est une solution moderne et efficace pour gérer les infrastructures techniques de vos bâtiments. Il permet de dissimuler et d\'organiser les câbles électriques, réseaux informatiques, systèmes de climatisation et autres équipements techniques tout en facilitant leur maintenance.',
    features: [
      'Gestion optimale des câbles',
      'Accès facile pour maintenance',
      'Modularité et flexibilité',
      'Résistance et durabilité',
      'Conformité aux normes',
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

