import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FeaturesPageContent } from './FeaturesPageContent';

export const metadata: Metadata = {
    title: 'Fonctionnalités — Skanit',
    description: 'Découvrez toutes les fonctionnalités de Skanit : menu digital, commande autonome, service connecté, dashboard et écran cuisine.',
};

export default function FonctionnalitesPage() {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: 100 }}>
                <FeaturesPageContent />
            </main>
            <Footer />
        </>
    );
}
