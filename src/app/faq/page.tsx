import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FAQPageContent } from './FAQPageContent';

export const metadata: Metadata = {
    title: 'FAQ — Skanit',
    description: 'Retrouvez les réponses à toutes vos questions sur Skanit : compatibilité, mise en place, RGPD, fonctionnalités et support.',
};

export default function FAQPage() {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: 100 }}>
                <FAQPageContent />
            </main>
            <Footer />
        </>
    );
}
