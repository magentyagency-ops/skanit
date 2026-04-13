'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { faqItems } from '@/data/faq';

export function FAQPageContent() {
    return (
        <>
            <section className="section">
                <div className="container" style={{ maxWidth: 760 }}>
                    <RevealSection>
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>FAQ</span>
                            <h1 style={{ marginBottom: 16 }}>
                                Questions <span style={{ color: 'var(--orange)' }}>fréquentes</span>
                            </h1>
                            <p style={{ fontSize: 18, maxWidth: 480, margin: '0 auto' }}>
                                Tout ce que vous devez savoir sur Skanit.
                            </p>
                        </div>
                    </RevealSection>
                    <RevealSection delay={1}>
                        <Accordion items={faqItems} />
                    </RevealSection>
                    <RevealSection delay={2}>
                        <div style={{ textAlign: 'center', marginTop: 48 }}>
                            <p style={{ fontSize: 16, color: 'var(--text-secondary)', marginBottom: 20 }}>
                                Vous ne trouvez pas la réponse à votre question ?
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                                <Button href="mailto:contact@skanit.fr" variant="secondary" icon="arrow">
                                    Nous contacter
                                </Button>
                                <Button href="/demo" variant="primary" icon="arrow">
                                    Demander une démo
                                </Button>
                            </div>
                        </div>
                    </RevealSection>
                </div>
            </section>
        </>
    );
}
