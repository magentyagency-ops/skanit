'use client';
import { useState } from 'react';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';
import { FeatureIcon } from '@/components/ui/Icons';

export function DemoPageContent() {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', restaurant: '', city: '', type: '', locations: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = (s: number) => {
        const e: Record<string, string> = {};
        if (s === 1) {
            if (!formData.name.trim()) e.name = 'Requis';
            if (!formData.email.trim()) e.email = 'Requis';
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Email invalide';
            if (!formData.restaurant.trim()) e.restaurant = 'Requis';
        }
        return e;
    };

    const nextStep = () => {
        const e = validate(step);
        if (Object.keys(e).length > 0) { setErrors(e); return; }
        setErrors({});
        if (step === 1) setStep(2);
        else { setSubmitted(true); }
    };

    const handleSubmit = (ev: React.FormEvent) => {
        ev.preventDefault();
        nextStep();
    };

    const inputStyle = (field: string) => `form-input ${errors[field] ? 'error' : ''}`;

    return (
        <section className="section">
            <div className="container" style={{ maxWidth: 960 }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: 48,
                        alignItems: 'flex-start',
                    }}
                    className="demo-grid"
                >
                    {/* Form side */}
                    <RevealSection>
                        <div>
                            <span className="badge badge-indigo" style={{ marginBottom: 16, display: 'inline-flex' }}>
                                Démo gratuite
                            </span>
                            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 16 }}>
                                Découvrez Skanit<br />
                                <span style={{ color: 'var(--orange)' }}>en action.</span>
                            </h1>
                            <p style={{ fontSize: 17, marginBottom: 36, maxWidth: 480 }}>
                                Remplissez le formulaire et notre équipe vous recontacte pour planifier une démonstration personnalisée.
                            </p>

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
                                        Merci {formData.name.split(' ')[0]}. On revient vers vous rapidement pour planifier votre démo.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    {/* Step indicator */}
                                    <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
                                        {[1, 2].map((s) => (
                                            <div
                                                key={s}
                                                style={{
                                                    flex: 1,
                                                    height: 4,
                                                    borderRadius: 2,
                                                    background: step >= s ? 'var(--orange)' : 'var(--bg-tertiary)',
                                                    transition: 'background 0.3s',
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {step === 1 ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                                                Étape 1 — Vos coordonnées
                                            </p>
                                            <div>
                                                <label className="form-label">Votre nom *</label>
                                                <input className={inputStyle('name')} placeholder="Jean Dupont" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                                {errors.name && <p className="form-error">{errors.name}</p>}
                                            </div>
                                            <div>
                                                <label className="form-label">Email professionnel *</label>
                                                <input className={inputStyle('email')} type="email" placeholder="contact@restaurant.fr" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                                {errors.email && <p className="form-error">{errors.email}</p>}
                                            </div>
                                            <div>
                                                <label className="form-label">Nom du restaurant *</label>
                                                <input className={inputStyle('restaurant')} placeholder="La Belle Assiette" value={formData.restaurant} onChange={(e) => setFormData({ ...formData, restaurant: e.target.value })} />
                                                {errors.restaurant && <p className="form-error">{errors.restaurant}</p>}
                                            </div>
                                            <div>
                                                <label className="form-label">Téléphone <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>(optionnel)</span></label>
                                                <input className="form-input" type="tel" placeholder="01 23 45 67 89" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                                            </div>
                                            <Button type="button" variant="primary" size="lg" onClick={nextStep} icon="arrow">
                                                Continuer
                                            </Button>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                                                Étape 2 — Votre établissement <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>(optionnel)</span>
                                            </p>
                                            <div>
                                                <label className="form-label">Ville</label>
                                                <input className="form-input" placeholder="Paris" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                                            </div>
                                            <div>
                                                <label className="form-label">Type de restaurant</label>
                                                <select
                                                    className="form-input"
                                                    value={formData.type}
                                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <option value="">Sélectionner...</option>
                                                    <option value="brasserie">Brasserie</option>
                                                    <option value="fastcasual">Fast casual</option>
                                                    <option value="gastronomique">Gastronomique</option>
                                                    <option value="bar-tapas">Bar & Tapas</option>
                                                    <option value="autre">Autre</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="form-label">Nombre d&apos;établissements</label>
                                                <input className="form-input" placeholder="1" value={formData.locations} onChange={(e) => setFormData({ ...formData, locations: e.target.value })} />
                                            </div>
                                            <div style={{ display: 'flex', gap: 12 }}>
                                                <Button type="button" variant="ghost" onClick={() => setStep(1)}>
                                                    Retour
                                                </Button>
                                                <Button type="submit" variant="primary" size="lg" icon="check" style={{ flex: 1 } as React.CSSProperties}>
                                                    Envoyer ma demande
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            )}
                        </div>
                    </RevealSection>

                    {/* Info side */}
                    <RevealSection delay={1}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            {/* What you'll see */}
                            <div className="card">
                                <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>🎯 Ce que vous verrez en démo</h3>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {[
                                        'Le menu digital complet en action',
                                        'Le dashboard restaurateur au quotidien',
                                        'L\'écran cuisine en temps réel',
                                        'Le parcours client de A à Z',
                                    ].map((item) => (
                                        <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--orange)', display: 'inline-flex', flexShrink: 0 }}>
                                                <FeatureIcon name="check" size={14} />
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Setup time */}
                            <div className="card">
                                <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>⏱️ Mise en place</h3>
                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                    La mise en place est conçue pour être rapide et accompagnée.
                                    Notre équipe s&apos;occupe de tout : configuration du menu, personnalisation
                                    de l&apos;interface, placement des QR codes et formation de votre équipe.
                                </p>
                            </div>

                            {/* Contact */}
                            <div
                                className="card"
                                style={{
                                    background: 'var(--gradient-cta)',
                                    border: '1px solid var(--border-accent)',
                                }}
                            >
                                <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>💬 Une question ?</h3>
                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>
                                    Notre équipe est disponible pour répondre à toutes vos questions.
                                </p>
                                <a
                                    href="mailto:contact@skanit.fr"
                                    style={{ color: 'var(--orange)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}
                                >
                                    contact@skanit.fr →
                                </a>
                            </div>
                        </div>
                    </RevealSection>
                </div>
            </div>

            <style jsx>{`
        @media (min-width: 768px) {
          .demo-grid {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
