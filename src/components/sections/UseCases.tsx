'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { useCases } from '@/data/useCases';

export function UseCases() {
    return (
        <section id="cas-usage" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 56 }}>
                        <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>
                            Cas d&apos;usage
                        </span>
                        <h2>Pour chaque type de restaurant.</h2>
                        <p style={{ marginTop: 16, maxWidth: 480, margin: '16px auto 0', fontSize: 17 }}>
                            Skanit s&apos;adapte à votre concept et à votre service.
                        </p>
                    </div>
                </RevealSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: 20,
                    }}
                >
                    {useCases.map((uc, i) => (
                        <RevealSection key={uc.id} delay={i + 1}>
                            <div className="card" style={{ height: '100%' }}>
                                <span style={{ fontSize: 36, display: 'block', marginBottom: 16 }}>{uc.icon}</span>
                                <h3 style={{ marginBottom: 8, fontSize: '1.15rem' }}>{uc.title}</h3>
                                <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--orange)', marginBottom: 8 }}>
                                    {uc.benefit}
                                </p>
                                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                                    {uc.example}
                                </p>
                            </div>
                        </RevealSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
