export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

export const faqItems: FAQItem[] = [
    {
        id: 'faq-1',
        question: 'Est-ce que ça marche sans installer d\'application ?',
        answer: 'Oui, Skanit fonctionne directement depuis le navigateur du smartphone. Vos clients n\'ont rien à télécharger : ils scannent le QR code et accèdent immédiatement au menu.',
    },
    {
        id: 'faq-3',
        question: 'Peut-on gérer les ruptures en temps réel ?',
        answer: 'Absolument. Depuis le dashboard, vous désactivez un plat en un clic. Le menu client se met à jour instantanément, évitant toute déception au moment de la commande.',
    },
    {
        id: 'faq-4',
        question: 'Est-ce que la cuisine reçoit les commandes directement ?',
        answer: 'Oui. Dès qu\'un client valide sa commande, elle apparaît en temps réel sur l\'écran cuisine (KDS). Le chef peut organiser, prioriser et marquer chaque plat comme prêt.',
    },
    {
        id: 'faq-5',
        question: 'Est-ce que je peux modifier mon menu facilement ?',
        answer: 'Tout est modifiable en temps réel depuis le dashboard : noms des plats, descriptions, prix, photos, disponibilités. Les changements sont visibles immédiatement côté client.',
    },
    {
        id: 'faq-6',
        question: 'Est-ce que c\'est rapide à mettre en place ?',
        answer: 'La mise en place est pensée pour être simple et accompagnée. Notre équipe vous guide à chaque étape : configuration du menu, placement des QR codes, formation de l\'équipe.',
    },
    {
        id: 'faq-7',
        question: 'Qu\'en est-il du RGPD et des données ?',
        answer: 'Skanit est conforme au RGPD. Nous ne collectons que les données strictement nécessaires au fonctionnement du service. Aucune donnée personnelle n\'est revendue. Hébergement européen.',
    },
    {
        id: 'faq-8',
        question: 'Quel support et accompagnement proposez-vous ?',
        answer: 'Nous proposons un accompagnement personnalisé : onboarding dédié, support réactif par chat et email, et un interlocuteur unique pour chaque établissement.',
    },
    {
        id: 'faq-9',
        question: 'Est-ce compatible avec ma caisse enregistreuse ?',
        answer: 'Skanit est conçu pour s\'intégrer progressivement à votre environnement. Contactez-nous pour discuter de la compatibilité avec votre système de caisse actuel.',
    },
    {
        id: 'faq-2',
        question: 'Pourquoi choisir le QR code plutôt que des bornes physiques ?',
        answer: 'Les bornes sont coûteuses (achat et maintenance), encombrantes et figées. Avec Skanit, chaque table devient une borne virtuelle sur le smartphone du client. Vous gagnez de l\'espace, évitez les files d\'attente et réduisez vos coûts d\'équipement par 10.',
    },
    {
        id: 'faq-10',
        question: 'Puis-je tester Skanit avant de m\'engager ?',
        answer: 'Bien sûr. Demandez une démo personnalisée et découvrez l\'expérience complète : menu digital, dashboard et écran cuisine.',
    },
];
