'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Accordion } from '@/components/ui/Accordion';
import { faqItems } from '@/data/faq';

export function FAQSection() {
    return (
        <section id="faq" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container" style={{ maxWidth: 760 }}>
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>
                            FAQ
                        </span>
                        <h2>Questions fréquentes</h2>
                        <p style={{ marginTop: 12, fontSize: 17 }}>
                            Tout ce que vous devez savoir pour vous lancer.
                        </p>
                    </div>
                </RevealSection>

                <RevealSection delay={1}>
                    <Accordion items={faqItems} />
                </RevealSection>

                <RevealSection delay={2}>
                    <div style={{ textAlign: 'center', marginTop: 40 }}>
                        <p style={{ fontSize: 15, color: 'var(--text-tertiary)', marginBottom: 16 }}>
                            Vous ne trouvez pas la réponse ?
                        </p>
                        <a
                            href="mailto:contact@skanit.fr"
                            style={{
                                color: 'var(--orange)',
                                fontWeight: 600,
                                fontSize: 15,
                                textDecoration: 'none',
                            }}
                        >
                            Contactez-nous →
                        </a>
                    </div>
                </RevealSection>
            </div>
        </section>
    );
}
