export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export const clientFeatures: Feature[] = [
  {
    id: 'menu-digital',
    icon: 'qr',
    title: 'Commande via QR Code',
    description: 'Scannez le QR code sur votre table et commandez en une seconde. Zéro téléchargement, zéro attente.',
    badge: 'Zéro attente',
  },
  {
    id: 'commande-autonome',
    icon: 'cart',
    title: 'Paiement à Table',
    description: 'Payez directement depuis votre smartphone une fois votre repas terminé. Plus besoin d\'attendre l\'addition.',
    badge: 'Paiement intégré',
  },
  {
    id: 'personnalisation',
    icon: 'settings',
    title: 'Options & Allergènes',
    description: 'Personnalisez vos plats selon vos goûts et consultez les allergènes en un clin d\'œil.',
  },
  {
    id: 'service-connecté',
    icon: 'bell',
    title: 'Appel Serveur Digital',
    description: 'Besoin de pain ou d\'eau ? Un clic sur votre mobile alerte immédiatement vos serveurs.',
  },
];

export const restaurantFeatures: Feature[] = [
  {
    id: 'economie-bornes',
    icon: 'money',
    title: 'Économisez sur les Bornes',
    description: 'Divisez vos coûts par 10 en remplaçant les bornes physiques par un système QR code flexible.',
    badge: 'Budget optimisé',
  },
  {
    id: 'gain-espace',
    icon: 'maximize',
    title: 'Gagnez de l\'Espace',
    description: 'Libérez votre entrée des bornes encombrantes et transformez chaque table en point de vente.',
  },
  {
    id: 'rotation-tables',
    icon: 'clock',
    title: 'Rotation Accélérée',
    description: 'Réduisez le temps d\'attente de 15% et servez plus de couverts à chaque service.',
    badge: 'Performance',
  },
  {
    id: 'panier-moyen',
    icon: 'trending',
    title: 'Panier Moyen +15%',
    description: 'L\'upsell automatique et les photos HD incitent naturellement les clients à commander davantage.',
  },
  {
    id: 'cuisine-connectee',
    icon: 'monitor',
    title: 'Cuisine en Temps Réel',
    description: 'Les commandes arrivent instantanément sur l\'écran cuisine. Zéro papier, zéro erreur de saisie.',
  },
];

export const detailedClientFeatures: Feature[] = [
  ...clientFeatures,
  {
    id: 'additions',
    icon: 'receipt',
    title: 'Addition Simplifiée',
    description: 'Consultez votre addition en temps réel et demandez-la quand vous êtes prêt.',
  },
];

export const detailedStaffFeatures: Feature[] = [
  ...restaurantFeatures,
  {
    id: 'ruptures',
    icon: 'alert',
    title: 'Ruptures & Disponibilités',
    description: 'Désactivez un plat en un clic si rupture de stock. Le menu client se met à jour instantanément.',
  },
  {
    id: 'kds',
    icon: 'kitchen',
    title: 'Mode Cuisine (KDS)',
    description: 'Écran cuisine dédié : tickets de commande en temps réel, gestion des priorités, validation plat par plat.',
  },
];
