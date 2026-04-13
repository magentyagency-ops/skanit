'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { detailedClientFeatures, detailedStaffFeatures } from '@/data/features';

export function FeaturesPageContent() {
    return (
        <>
            {/* Hero */}
            <section className="section" style={{ paddingBottom: 40 }}>
                <div className="container">
                    <RevealSection>
                        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
                            <span className="badge badge-indigo" style={{ marginBottom: 16, display: 'inline-flex' }}>
                                Fonctionnalités
                            </span>
                            <h1 style={{ marginBottom: 16 }}>
                                Tout ce qu&apos;il faut pour
                                <span style={{ color: 'var(--orange)' }}> digitaliser </span>
                                votre restaurant.
                            </h1>
                            <p style={{ fontSize: 18, maxWidth: 520, margin: '0 auto' }}>
                                Du menu digital à l&apos;écran cuisine, chaque fonctionnalité est pensée pour simplifier le service et sublimer l&apos;expérience.
                            </p>
                        </div>
                    </RevealSection>
                </div>
            </section>

            {/* Client parcours */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <RevealSection>
                        <div style={{ marginBottom: 48 }}>
                            <span className="badge badge-mint" style={{ marginBottom: 12, display: 'inline-flex' }}>
                                👤 Parcours Client
                            </span>
                            <h2>L&apos;expérience côté salle</h2>
                            <p style={{ marginTop: 12, fontSize: 17, maxWidth: 480 }}>
                                De l&apos;arrivée au départ, chaque étape est fluide et intuitive.
                            </p>
                        </div>
                    </RevealSection>
                    <div className="grid-features">
                        {detailedClientFeatures.map((f, i) => (
                            <RevealSection key={f.id} delay={Math.min(i + 1, 4)}>
                                <Card
                                    icon={f.icon}
                                    title={f.title}
                                    description={f.description}
                                    badge={f.badge}
                                />
                            </RevealSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Staff parcours */}
            <section className="section">
                <div className="container">
                    <RevealSection>
                        <div style={{ marginBottom: 48 }}>
                            <span className="badge badge-indigo" style={{ marginBottom: 12, display: 'inline-flex' }}>
                                🍽️ Parcours Staff
                            </span>
                            <h2>L&apos;efficacité côté équipe</h2>
                            <p style={{ marginTop: 12, fontSize: 17, maxWidth: 480 }}>
                                Des outils pro pensés pour la réalité du service.
                            </p>
                        </div>
                    </RevealSection>
                    <div className="grid-features">
                        {detailedStaffFeatures.map((f, i) => (
                            <RevealSection key={f.id} delay={Math.min(i + 1, 4)}>
                                <Card
                                    icon={f.icon}
                                    title={f.title}
                                    description={f.description}
                                    badge={f.badge}
                                    variant="proof"
                                />
                            </RevealSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--bg-secondary)', textAlign: 'center' }}>
                <div className="container">
                    <RevealSection>
                        <h2 style={{ marginBottom: 16 }}>Prêt à transformer votre service ?</h2>
                        <p style={{ fontSize: 17, marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
                            Demandez une démo personnalisée et découvrez toutes les fonctionnalités en action.
                        </p>
                        <Button href="/demo" variant="primary" size="lg" icon="arrow">
                            Demander une démo
                        </Button>
                    </RevealSection>
                </div>
            </section>
        </>
    );
}
