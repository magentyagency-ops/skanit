import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
    title: 'Mentions légales & RGPD — Skanit',
    description: 'Mentions légales, conditions d\'utilisation et politique de confidentialité de Skanit.',
};

export default function MentionsLegalesPage() {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: 120 }}>
                <section className="section" style={{ paddingTop: 0 }}>
                    <div className="container" style={{ maxWidth: 760 }}>
                        <h1 style={{ marginBottom: 40, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                            Mentions légales
                        </h1>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
                            <div>
                                <h2 style={{ fontSize: '1.3rem', marginBottom: 12, color: 'var(--text-primary)' }}>Éditeur du site</h2>
                                <p style={{ fontSize: 15, lineHeight: 1.8 }}>
                                    Le site skanit.fr est édité par Skanit SAS.<br />
                                    Siège social : [Adresse à compléter]<br />
                                    RCS : [À compléter]<br />
                                    Directeur de la publication : [À compléter]<br />
                                    Contact : contact@skanit.fr
                                </p>
                            </div>

                            <div>
                                <h2 style={{ fontSize: '1.3rem', marginBottom: 12, color: 'var(--text-primary)' }}>Hébergement</h2>
                                <p style={{ fontSize: 15, lineHeight: 1.8 }}>
                                    Ce site est hébergé par [Hébergeur à compléter].<br />
                                    Adresse : [À compléter]
                                </p>
                            </div>

                            <div>
                                <h2 style={{ fontSize: '1.3rem', marginBottom: 12, color: 'var(--text-primary)' }}>Propriété intellectuelle</h2>
                                <p style={{ fontSize: 15, lineHeight: 1.8 }}>
                                    L&apos;ensemble des contenus de ce site (textes, images, vidéos, logos, icônes) sont protégés
                                    par le droit de la propriété intellectuelle. Toute reproduction, représentation ou diffusion,
                                    totale ou partielle, est interdite sans autorisation préalable.
                                </p>
                            </div>

                            <div id="rgpd">
                                <h2 style={{ fontSize: '1.3rem', marginBottom: 12, color: 'var(--text-primary)' }}>Protection des données (RGPD)</h2>
                                <p style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
                                    Conformément au Règlement Général sur la Protection des Données (RGPD),
                                    vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données personnelles.
                                </p>
                                <ul style={{ listStyle: 'disc', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <li style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        <strong style={{ color: 'var(--text-primary)' }}>Données collectées :</strong> nom, email, téléphone (optionnel),
                                        nom du restaurant, ville — uniquement via les formulaires de contact et de demande de démo.
                                    </li>
                                    <li style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        <strong style={{ color: 'var(--text-primary)' }}>Finalité :</strong> traitement des demandes de démonstration
                                        et communication commerciale.
                                    </li>
                                    <li style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        <strong style={{ color: 'var(--text-primary)' }}>Conservation :</strong> les données sont conservées pendant la
                                        durée nécessaire au traitement de votre demande et sont supprimées au-delà.
                                    </li>
                                    <li style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        <strong style={{ color: 'var(--text-primary)' }}>Hébergement :</strong> vos données sont hébergées en Europe.
                                    </li>
                                    <li style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        <strong style={{ color: 'var(--text-primary)' }}>Vos droits :</strong> pour exercer vos droits d&apos;accès,
                                        de rectification ou de suppression, contactez-nous à contact@skanit.fr.
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h2 style={{ fontSize: '1.3rem', marginBottom: 12, color: 'var(--text-primary)' }}>Cookies</h2>
                                <p style={{ fontSize: 15, lineHeight: 1.8 }}>
                                    Ce site utilise uniquement des cookies techniques nécessaires à son fonctionnement
                                    (préférence de thème). Aucun cookie publicitaire ou de suivi n&apos;est utilisé.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
