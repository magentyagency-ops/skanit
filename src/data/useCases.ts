export interface UseCase {
    id: string;
    icon: string;
    title: string;
    benefit: string;
    example: string;
}

export const useCases: UseCase[] = [
    {
        id: 'fast-casual',
        icon: '🍔',
        title: 'Fast Casual / Street Food',
        benefit: 'Remplacez vos bornes coûteuses',
        example: 'Plus besoin de file d\'attente devant une borne. Vos clients s\'installent, scannent et commandent. Gain de place et économies de maintenance garantis.',
    },
    {
        id: 'brasserie',
        icon: '🍺',
        title: 'Brasserie & Grand Débit',
        benefit: 'Libérez vos serveurs',
        example: 'En période de rush, laissez les clients commander leurs boissons et plats simples. Vos serveurs se concentrent sur l\'accueil et le conseil.',
    },
    {
        id: 'bar-tapas',
        icon: '🍷',
        title: 'Bar & Tapas',
        benefit: 'Multipliez les commandes',
        example: 'Les clients recommandent une tournée ou une planche au fil de la soirée sans attendre qu\'un serveur passe. Le panier moyen s\'envole.',
    },
    {
        id: 'food-court',
        icon: '🍕',
        title: 'Food Court',
        benefit: 'Centralisez les commandes',
        example: 'Un seul QR code pour commander auprès de plusieurs stands. Une expérience fluide pour le client et une gestion simplifiée pour vous.',
    },
];

export const steps = [
    {
        id: 'step-1',
        number: '01',
        title: 'Scannez à Table',
        description: 'Le client scanne le QR code placé sur sa table. Pas d\'application, pas de compte à créer.',
        icon: 'qr',
    },
    {
        id: 'step-2',
        number: '02',
        title: 'Commandez & Payez',
        description: 'Il choisit ses plats et paie directement en ligne ou au comptoir. La commande part en cuisine.',
        icon: 'menu',
    },
    {
        id: 'step-3',
        number: '03',
        title: 'Dégustez sans Attente',
        description: 'Le service apporte la commande à la bonne table. Vos clients sont ravis, votre salle tourne mieux.',
        icon: 'check',
    },
];
