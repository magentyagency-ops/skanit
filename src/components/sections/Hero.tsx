'use client';
import { RevealSection } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';
import { PhoneMockup, QRMockup } from '@/components/mockups/Mockups';

export function Hero() {
    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                paddingTop: 100,
                paddingBottom: 80,
                overflow: 'hidden',
            }}
        >
            {/* Background glows */}
            <div
                className="hero-glow"
                style={{
                    position: 'absolute',
                    top: '-30%',
                    left: '20%',
                    width: '60%',
                    height: '80%',
                    background: 'radial-gradient(ellipse, rgba(52,211,153,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />
            <div
                className="hero-glow"
                style={{
                    position: 'absolute',
                    top: '10%',
                    right: '0',
                    width: '40%',
                    height: '60%',
                    background: 'radial-gradient(ellipse, rgba(129,140,248,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    animationDelay: '4s',
                }}
            />

            <div className="container">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: 60,
                        alignItems: 'center',
                    }}
                >
                    <div style={{ maxWidth: 640 }}>
                        <RevealSection>
                            <span className="badge badge-indigo" style={{ marginBottom: 20, display: 'inline-flex' }}>
                                ✨ L&apos;Expérience Restaurant Connectée
                            </span>
                        </RevealSection>

                        <RevealSection delay={1}>
                            <h1 style={{ marginBottom: 24 }}>
                                Vos clients commandent et paient directement
                                <span style={{ color: 'var(--orange)' }}> à table.</span>
                            </h1>
                        </RevealSection>

                        <RevealSection delay={2}>
                            <p style={{ fontSize: 18, lineHeight: 1.7, marginBottom: 36, maxWidth: 600 }}>
                                Sans attendre, sans application. Vous servez plus vite et optimisez votre salle.
                            </p>
                        </RevealSection>

                        <RevealSection delay={3}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 48 }}>
                                <Button href="/demo" variant="primary" size="lg" icon="arrow">
                                    Demander une démo
                                </Button>
                            </div>
                        </RevealSection>


                    </div>

                    {/* Mockups - shown on desktop */}
                    <RevealSection delay={2} className="hero-phone">
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                            <div style={{ position: 'relative', zIndex: 2 }}>
                                <PhoneMockup />
                            </div>
                            
                            {/* QR Code Stand */}
                            <div style={{ 
                                position: 'absolute', 
                                right: -60, 
                                bottom: 20, 
                                zIndex: 3,
                                transform: 'rotate(8deg)',
                                transition: 'transform 0.3s ease',
                             }}
                             onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg) translateY(-10px)'}
                             onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(8deg)'}
                             >
                                <QRMockup />
                            </div>
                        </div>
                    </RevealSection>
                </div>

                {/* Testimonial */}
                <RevealSection delay={4}>
                    <div style={{ marginTop: 80, display: 'flex', justifyContent: 'center' }}>
                        <div
                            className="card"
                            style={{
                                padding: '40px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                gap: 24,
                                maxWidth: 800,
                                position: 'relative',
                                background: 'linear-gradient(to bottom right, var(--bg-card), var(--bg-secondary))',
                                border: '1px solid var(--border-primary)',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Decorative background element */}
                            <div style={{
                                position: 'absolute',
                                top: -10,
                                left: 10,
                                fontSize: 120,
                                color: 'var(--orange)',
                                opacity: 0.08,
                                fontFamily: 'serif',
                                lineHeight: 1,
                                pointerEvents: 'none',
                                userSelect: 'none'
                             }}>
                                &quot;
                            </div>

                            <div style={{ display: 'flex', gap: 4 }}>
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <span key={s} style={{ color: 'var(--orange)', fontSize: 18 }}>★</span>
                                ))}
                            </div>
                            <p style={{ 
                                fontSize: 20, 
                                lineHeight: 1.6, 
                                color: 'var(--text-primary)',
                                fontWeight: 500,
                                fontStyle: 'italic',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                &quot;Franchement, ça nous a changé la vie. Plus besoin de courir partout pour prendre les commandes ou apporter l&apos;addition. Les clients scannent, commandent, et nous on se concentre sur le service. C&apos;est devenu indispensable.&quot;
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
                                <div style={{ 
                                    width: 48, 
                                    height: 48, 
                                    borderRadius: '50%', 
                                    background: 'linear-gradient(135deg, var(--orange), #ff985c)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 800,
                                    color: 'white',
                                    fontSize: 18,
                                    boxShadow: '0 4px 12px rgba(255, 117, 31, 0.3)'
                                }}>
                                    N
                                </div>
                                <div style={{ textAlign: 'left' }}>
                                    <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Nassim</p>
                                    <p style={{ fontSize: 14, color: 'var(--text-tertiary)', fontWeight: 500 }}>Directeur de LaScampia</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </RevealSection>
            </div>

            <style jsx>{`
        @media (min-width: 1024px) {
          .container > div:first-child {
            grid-template-columns: 1fr auto !important;
          }
        }
      `}</style>
        </section>
    );
}
