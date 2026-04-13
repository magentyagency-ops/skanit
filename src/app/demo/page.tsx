import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DemoPageContent } from './DemoPageContent';

export const metadata: Metadata = {
    title: 'Demander une démo — Skanit',
    description: 'Réservez une démonstration personnalisée de Skanit. Découvrez le menu digital et le dashboard restaurateur en action.',
};

export default function DemoPage() {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: 100 }}>
                <DemoPageContent />
            </main>
            <Footer />
        </>
    );
}
