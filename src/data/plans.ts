export interface PlanFeature {
    name: string;
    starter: boolean | string;
    pro: boolean | string;
    multi: boolean | string;
}

export interface Plan {
    id: string;
    name: string;
    subtitle: string;
    price: string;
    period: string;
    highlight?: boolean;
    badge?: string;
    features: string[];
    cta: string;
}

export const plans: Plan[] = [
    {
        id: 'starter',
        name: 'Starter',
        subtitle: 'Digitalisez votre carte sans frais de matériel',
        price: 'Sur devis',
        period: '',
        features: [
            'Menu digital QR code',
            'Jusqu\'à 50 plats',
            'Personnalisation basique',
            'Support par email',
            '1 établissement',
        ],
        cta: 'Demander un devis',
    },
    {
        id: 'pro',
        name: 'Pro',
        subtitle: 'L\'alternative idéale aux bornes de commande',
        price: 'Sur devis',
        period: '',
        highlight: true,
        badge: 'Populaire',
        features: [
            'Tout Starter +',
            'Paiement & Commande à table',
            'Écran cuisine (KDS)',
            'Photos Haute Définition',
            'Dashboard & statistiques',
            'Appels serveurs digitaux',
            'Support prioritaire',
        ],
        cta: 'Demander une démo',
    },
    {
        id: 'multi',
        name: 'Multi',
        subtitle: 'Pour les chaînes et groupes de restauration',
        price: 'Sur devis',
        period: '',
        features: [
            'Tout Pro +',
            'Multi-établissements',
            'Accompagnement dédié',
            'NFC plaques (option)',
            'Interlocuteur unique',
            'Formation sur site au déploiement',
        ],
        cta: 'Parler à un expert',
    },
];

export const comparisonFeatures: PlanFeature[] = [
    { name: 'Menu digital QR code', starter: true, pro: true, multi: true },
    { name: 'Nombre de plats', starter: 'Jusqu\'à 50', pro: 'Illimité', multi: 'Illimité' },
    { name: 'Photos Haute Définition', starter: false, pro: true, multi: true },
    { name: 'Commande en autonomie', starter: false, pro: true, multi: true },
    { name: 'Service connecté', starter: false, pro: true, multi: true },
    { name: 'Écran cuisine (KDS)', starter: false, pro: true, multi: true },
    { name: 'Dashboard & statistiques', starter: 'Basique', pro: 'Complet', multi: 'Avancé' },
    { name: 'Multi-établissements', starter: false, pro: false, multi: true },
    { name: 'Personnalisation', starter: 'Basique', pro: 'Avancée', multi: 'Sur mesure' },
    { name: 'NFC plaques', starter: false, pro: 'Option', multi: 'Inclus' },
    { name: 'Accompagnement', starter: 'Email', pro: 'Prioritaire', multi: 'Dédié' },
    { name: 'Formation', starter: false, pro: 'En ligne', multi: 'Sur site' },
];
