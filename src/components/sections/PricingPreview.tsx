'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';
import { plans } from '@/data/plans';
import { FeatureIcon } from '@/components/ui/Icons';

export function PricingPreview() {
    return (
        <section id="tarifs-preview" className="section">
            <div className="container">
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 56 }}>
                        <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>
                            Tarifs
                        </span>
                        <h2>Un plan adapté à votre établissement.</h2>
                        <p style={{ marginTop: 16, maxWidth: 480, margin: '16px auto 0', fontSize: 17 }}>
                            De la digitalisation simple à l&apos;expérience connectée complète.
                        </p>
                    </div>
                </RevealSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 20,
                        maxWidth: 960,
                        margin: '0 auto',
                    }}
                >
                    {plans.map((plan, i) => (
                        <RevealSection key={plan.id} delay={i + 1}>
                            <div
                                className="card"
                                style={{
                                    position: 'relative',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: plan.highlight ? '2px solid var(--orange)' : undefined,
                                    boxShadow: plan.highlight ? '0 0 40px var(--orange-glow)' : undefined,
                                }}
                            >
                                {plan.badge && (
                                    <span className="badge badge-mint" style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>
                                        {plan.badge}
                                    </span>
                                )}
                                <div style={{ marginBottom: 20 }}>
                                    <h3 style={{ fontSize: '1.3rem', marginBottom: 4 }}>{plan.name}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>{plan.subtitle}</p>
                                </div>
                                <div style={{ marginBottom: 24 }}>
                                    <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)' }}>{plan.price}</span>
                                </div>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28, flex: 1 }}>
                                    {plan.features.map((f) => (
                                        <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--orange)', display: 'inline-flex', flexShrink: 0 }}>
                                                <FeatureIcon name="check" size={14} />
                                            </span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    href={plan.id === 'pro' ? '/demo' : '/tarifs'}
                                    variant={plan.highlight ? 'primary' : 'secondary'}
                                    className="full-width-btn"
                                >
                                    {plan.cta}
                                </Button>
                            </div>
                        </RevealSection>
                    ))}
                </div>

                <RevealSection delay={4}>
                    <div style={{ textAlign: 'center', marginTop: 40 }}>
                        <Button href="/tarifs" variant="ghost" icon="chevron">
                            Voir le détail des offres
                        </Button>
                    </div>
                </RevealSection>
            </div>

            <style jsx>{`
        :global(.full-width-btn) {
          width: 100% !important;
        }
      `}</style>
        </section>
    );
}
