'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';
import { FeatureIcon } from '@/components/ui/Icons';
import { plans, comparisonFeatures } from '@/data/plans';

export function PricingPageContent() {
    return (
        <>
            {/* Hero */}
            <section className="section" style={{ paddingBottom: 40 }}>
                <div className="container">
                    <RevealSection>
                        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
                            <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>
                                Tarifs
                            </span>
                            <h1 style={{ marginBottom: 16 }}>
                                Des offres <span style={{ color: 'var(--orange)' }}>claires</span>, sans surprise.
                            </h1>
                            <p style={{ fontSize: 18, maxWidth: 520, margin: '0 auto' }}>
                                Choisissez le plan qui correspond à votre établissement. Évoluez à votre rythme.
                            </p>
                        </div>
                    </RevealSection>
                </div>
            </section>

            {/* Plans */}
            <section style={{ paddingBottom: 80 }}>
                <div className="container">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: 20,
                            maxWidth: 960,
                            margin: '0 auto 64px',
                        }}
                    >
                        {plans.map((plan, i) => (
                            <RevealSection key={plan.id} delay={i + 1}>
                                <div
                                    className="card"
                                    style={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        position: 'relative',
                                        border: plan.highlight ? '2px solid var(--orange)' : undefined,
                                        boxShadow: plan.highlight ? '0 0 40px var(--orange-glow)' : undefined,
                                    }}
                                >
                                    {plan.badge && (
                                        <span className="badge badge-mint" style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>
                                            {plan.badge}
                                        </span>
                                    )}
                                    <h3 style={{ fontSize: '1.3rem', marginBottom: 4 }}>{plan.name}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-tertiary)', marginBottom: 20 }}>{plan.subtitle}</p>
                                    <span style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 24, display: 'block' }}>{plan.price}</span>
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
                                        href="/demo"
                                        variant={plan.highlight ? 'primary' : 'secondary'}
                                        style={{ width: '100%' } as React.CSSProperties}
                                    >
                                        {plan.cta}
                                    </Button>
                                </div>
                            </RevealSection>
                        ))}
                    </div>

                    {/* Comparison table */}
                    <RevealSection>
                        <div style={{ marginBottom: 16 }}>
                            <h2 style={{ textAlign: 'center', marginBottom: 32 }}>Comparatif détaillé</h2>
                        </div>
                        <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)' }}>
                            <table className="comparison-table">
                                <thead>
                                    <tr>
                                        <th style={{ textAlign: 'left' }}>Fonctionnalité</th>
                                        <th>Starter</th>
                                        <th style={{ color: 'var(--orange)' }}>Pro</th>
                                        <th>Multi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonFeatures.map((f) => (
                                        <tr key={f.name}>
                                            <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{f.name}</td>
                                            {(['starter', 'pro', 'multi'] as const).map((plan) => (
                                                <td key={plan}>
                                                    {f[plan] === true ? (
                                                        <span style={{ color: 'var(--orange)', display: 'inline-flex' }}>
                                                            <FeatureIcon name="check" size={16} />
                                                        </span>
                                                    ) : f[plan] === false ? (
                                                        <span style={{ color: 'var(--text-tertiary)' }}>—</span>
                                                    ) : (
                                                        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{f[plan]}</span>
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </RevealSection>

                    {/* Options */}
                    <RevealSection delay={1}>
                        <div style={{ marginTop: 64, textAlign: 'center' }}>
                            <h3 style={{ marginBottom: 20 }}>Options supplémentaires</h3>
                            <div
                                style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    justifyContent: 'center',
                                    gap: 12,
                                }}
                            >
                                {['Multi-établissements', 'Accompagnement premium', 'Personnalisation avancée', 'NFC plaques'].map((opt) => (
                                    <span key={opt} className="badge badge-indigo" style={{ fontSize: 13, padding: '6px 16px' }}>
                                        {opt}
                                    </span>
                                ))}
                            </div>
                            <div style={{ marginTop: 32 }}>
                                <Button href="/demo" variant="primary" size="lg" icon="arrow">
                                    Parler à un expert
                                </Button>
                            </div>
                        </div>
                    </RevealSection>
                </div>
            </section>
        </>
    );
}
