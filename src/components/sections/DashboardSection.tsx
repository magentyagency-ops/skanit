'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { DashboardMockup, KDSMockup } from '@/components/mockups/Mockups';
import { FeatureIcon } from '@/components/ui/Icons';

export function DashboardSection() {
    return (
        <section id="produit" className="section">
            <div className="container">
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <span className="badge badge-mint" style={{ marginBottom: 16, display: 'inline-flex' }}>
                            🖥️ Côté pro
                        </span>
                        <h2>Votre restaurant,<br />pilotable en temps réel.</h2>
                        <p style={{ marginTop: 16, maxWidth: 520, margin: '16px auto 0', fontSize: 17 }}>
                            Dashboard intuitif pour la salle. Écran dédié pour la cuisine.
                        </p>
                    </div>
                </RevealSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: 64,
                    }}
                >
                    {/* Dashboard */}
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: 40,
                            alignItems: 'center',
                        }}
                        className="dashboard-row"
                    >
                        <RevealSection>
                            <DashboardMockup />
                        </RevealSection>
                        <RevealSection delay={1}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: 16 }}>Dashboard Restaurateur</h3>
                                <p style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 20 }}>
                                    Gérez votre menu, suivez vos tables et analysez vos performances depuis une interface unique.
                                </p>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {[
                                        'Modifier les prix et descriptions en temps réel',
                                        'Activer ou désactiver un plat en un clic',
                                        'Gestion des tables et de l\'occupation',
                                        'Suivi du chiffre d\'affaires et des tendances',
                                        'Identifier les pics d\'affluence',
                                    ].map((item) => (
                                        <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--orange)', display: 'inline-flex', marginTop: 2, flexShrink: 0 }}>
                                                <FeatureIcon name="check" size={16} />
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </RevealSection>
                    </div>

                    {/* KDS */}
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: 40,
                            alignItems: 'center',
                        }}
                        className="kds-row"
                    >
                        <RevealSection delay={1}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: 16 }}>Écran Cuisine (KDS)</h3>
                                <p style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 20 }}>
                                    Les commandes arrivent en temps réel. Le chef organise, priorise et marque chaque
                                    plat comme prêt.
                                </p>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {[
                                        'Réception instantanée des commandes',
                                        'Organisation par priorité et ancienneté',
                                        'Validation plat par plat',
                                        'Zéro papier, zéro oubli',
                                    ].map((item) => (
                                        <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--indigo)', display: 'inline-flex', marginTop: 2, flexShrink: 0 }}>
                                                <FeatureIcon name="check" size={16} />
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </RevealSection>
                        <RevealSection>
                            <KDSMockup />
                        </RevealSection>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @media (min-width: 1024px) {
          .dashboard-row {
            grid-template-columns: 1.2fr 1fr !important;
          }
          .kds-row {
            grid-template-columns: 1fr 1.2fr !important;
          }
        }
      `}</style>
        </section>
    );
}
