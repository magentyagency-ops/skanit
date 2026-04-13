'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Card } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { clientFeatures, restaurantFeatures } from '@/data/features';

export function ClientsVsRestaurants() {
    return (
        <section id="restaurateurs" className="section">
            <div className="container">
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <span className="badge badge-indigo" style={{ marginBottom: 16, display: 'inline-flex' }}>
                            Deux univers, une solution
                        </span>
                        <h2>Conçu pour vos clients.<br />Pensé pour votre équipe.</h2>
                        <p style={{ marginTop: 16, maxWidth: 520, margin: '16px auto 0', fontSize: 17 }}>
                            Skanit améliore l&apos;expérience à chaque étape — côté salle et côté cuisine.
                        </p>
                    </div>
                </RevealSection>

                <RevealSection delay={1}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <Tabs
                            tabs={[
                                { id: 'clients', label: '👤 Pour les Clients' },
                                { id: 'restaurants', label: '🍽️ Pour les Restaurateurs' },
                            ]}
                        >
                            {/* Client features */}
                            <div className="grid-features">
                                {clientFeatures.map((f) => (
                                    <Card
                                        key={f.id}
                                        icon={f.icon}
                                        title={f.title}
                                        description={f.description}
                                        badge={f.badge}
                                    />
                                ))}
                            </div>
                            {/* Restaurant features */}
                            <div className="grid-features">
                                {restaurantFeatures.map((f) => (
                                    <Card
                                        key={f.id}
                                        icon={f.icon}
                                        title={f.title}
                                        description={f.description}
                                        badge={f.badge}
                                        variant="proof"
                                    />
                                ))}
                            </div>
                        </Tabs>
                    </div>
                </RevealSection>
            </div>
        </section>
    );
}
