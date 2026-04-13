'use client';
import { useState } from 'react';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';
import { FeatureIcon } from '@/components/ui/Icons';

export function FinalCTA() {
    const [formData, setFormData] = useState({ name: '', city: '', email: '', phone: '', covers: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!formData.name.trim()) e.name = 'Requis';
        if (!formData.email.trim()) e.email = 'Requis';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Email invalide';
        return e;
    };

    const handleSubmit = (ev: React.FormEvent) => {
        ev.preventDefault();
        const e = validate();
        if (Object.keys(e).length > 0) {
            setErrors(e);
            return;
        }
        setErrors({});
        setSubmitted(true);
    };

    return (
        <section
            id="contact"
            className="section"
            style={{
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Gradient background */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--gradient-cta)',
                    pointerEvents: 'none',
                }}
            />
            <div
                className="hero-glow"
                style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '40%',
                    width: '40%',
                    height: '80%',
                    background: 'radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: 760 }}>
                <RevealSection>
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <h2 style={{ marginBottom: 16 }}>
                            Faites vivre une expérience
                            <span style={{ color: 'var(--orange)' }}> mémorable </span>
                            à vos clients.
                        </h2>
                        <p style={{ fontSize: 17, maxWidth: 480, margin: '0 auto' }}>
                            Rejoignez les restaurateurs qui modernisent leur service avec Skanit.
                        </p>
                    </div>
                </RevealSection>

                <RevealSection delay={1}>
                    {submitted ? (
                        <div
                            className="card"
                            style={{
                                textAlign: 'center',
                                padding: 48,
                                border: '2px solid rgba(52,211,153,0.2)',
                            }}
                        >
                            <div
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: '50%',
                                    background: 'var(--orange-glow)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    color: 'var(--orange)',
                                }}
                            >
                                <FeatureIcon name="check" size={32} />
                            </div>
                            <h3 style={{ marginBottom: 8, fontSize: '1.3rem' }}>Demande envoyée !</h3>
                            <p style={{ fontSize: 16, color: 'var(--text-secondary)' }}>
                                Merci pour votre intérêt. On revient vers vous rapidement.
                            </p>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="card"
                            style={{ padding: 36 }}
                        >
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr',
                                    gap: 18,
                                }}
                                className="form-grid"
                            >
                                <div>
                                    <label className="form-label">Nom du restaurant *</label>
                                    <input
                                        className={`form-input ${errors.name ? 'error' : ''}`}
                                        placeholder="La Belle Assiette"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    {errors.name && <p className="form-error">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="form-label">Ville</label>
                                    <input
                                        className="form-input"
                                        placeholder="Paris"
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Email *</label>
                                    <input
                                        className={`form-input ${errors.email ? 'error' : ''}`}
                                        type="email"
                                        placeholder="contact@restaurant.fr"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                    {errors.email && <p className="form-error">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className="form-label">Téléphone <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>(optionnel)</span></label>
                                    <input
                                        className="form-input"
                                        type="tel"
                                        placeholder="01 23 45 67 89"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Nombre de couverts <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>(optionnel)</span></label>
                                    <input
                                        className="form-input"
                                        placeholder="60"
                                        value={formData.covers}
                                        onChange={(e) => setFormData({ ...formData, covers: e.target.value })}
                                    />
                                </div>
                                <div style={{ paddingTop: 8 }}>
                                    <Button type="submit" variant="primary" size="lg" className="full-width-btn">
                                        Demander une démo
                                    </Button>
                                </div>
                            </div>
                        </form>
                    )}
                </RevealSection>
            </div>

            <style jsx>{`
        @media (min-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        :global(.full-width-btn) {
          width: 100% !important;
        }
      `}</style>
        </section>
    );
}
