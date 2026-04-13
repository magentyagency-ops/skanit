'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { FeatureIcon } from '@/components/ui/Icons';
import { steps } from '@/data/useCases';

export function HowItWorks() {
    return (
        <section id="comment-ca-marche" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>Simple & rapide</span>
                        <h2>Comment ça marche</h2>
                        <p style={{ marginTop: 16, maxWidth: 480, margin: '16px auto 0', fontSize: 17 }}>
                            Trois étapes. Zéro friction.
                        </p>
                    </div>
                </RevealSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: 32,
                        position: 'relative',
                    }}
                >
                    {/* Connection line for desktop */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 40,
                            left: '16.6%',
                            right: '16.6%',
                            height: 2,
                            background: 'linear-gradient(90deg, var(--orange), var(--indigo))',
                            opacity: 0.15,
                            zIndex: 0,
                            display: 'none',
                        }}
                        className="steps-line"
                    />

                    {steps.map((step, i) => (
                        <RevealSection key={step.id} delay={i + 1}>
                            <div
                                style={{
                                    textAlign: 'center',
                                    position: 'relative',
                                    zIndex: 1,
                                }}
                            >
                                <div
                                    style={{
                                        width: 72,
                                        height: 72,
                                        borderRadius: 'var(--radius-xl)',
                                        background: i === 1 ? 'var(--indigo-glow)' : 'var(--orange-glow)',
                                        border: `2px solid ${i === 1 ? 'rgba(129,140,248,0.2)' : 'rgba(52,211,153,0.2)'}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px',
                                        color: i === 1 ? 'var(--indigo)' : 'var(--orange)',
                                    }}
                                >
                                    <FeatureIcon name={step.icon} size={28} />
                                </div>
                                <span
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: i === 1 ? 'var(--indigo)' : 'var(--orange)',
                                        letterSpacing: '0.04em',
                                    }}
                                >
                                    {step.number}
                                </span>
                                <h3 style={{ marginTop: 8, marginBottom: 8 }}>{step.title}</h3>
                                <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 280, margin: '0 auto' }}>
                                    {step.description}
                                </p>
                            </div>
                        </RevealSection>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @media (min-width: 768px) {
          .steps-line {
            display: block !important;
          }
        }
      `}</style>
        </section>
    );
}
