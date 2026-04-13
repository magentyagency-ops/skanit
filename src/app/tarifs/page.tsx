import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PricingPageContent } from './PricingPageContent';

export const metadata: Metadata = {
    title: 'Tarifs — Skanit',
    description: 'Découvrez les offres Skanit : Starter, Pro et Multi. Un plan adapté à chaque type de restaurant.',
};

export default function TarifsPage() {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: 100 }}>
                <PricingPageContent />
            </main>
            <Footer />
        </>
    );
}
