'use client';
import Link from 'next/link';

const footerLinks = {
    Produit: [
        { label: 'Fonctionnalités', href: '/fonctionnalites' },
        { label: 'Tarifs', href: '/tarifs' },
        { label: 'Demander une démo', href: '/demo' },
    ],
    Ressources: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Mentions légales', href: '/mentions-legales' },
        { label: 'RGPD', href: '/mentions-legales#rgpd' },
    ],
    Contact: [
        { label: 'contact@skanit.fr', href: 'mailto:contact@skanit.fr' },
        { label: 'Twitter / X', href: '#' },
        { label: 'LinkedIn', href: '#' },
    ],
};

export function Footer() {
    return (
        <footer
            style={{
                borderTop: '1px solid var(--border-primary)',
                padding: '64px 0 32px',
                background: 'var(--bg-secondary)',
            }}
        >
            <div className="container">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 40,
                        marginBottom: 48,
                    }}
                >
                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                            <img src="/logo-skanit.png" alt="Skanit logo" style={{ height: 32, width: 'auto' }} />
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--text-tertiary)', lineHeight: 1.6, maxWidth: 280 }}>
                            L&apos;alternative intelligente aux bornes de commande.
                            Commande à table, paiement digital et dashboard pro.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4
                                style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em',
                                    color: 'var(--text-tertiary)',
                                    marginBottom: 16,
                                }}
                            >
                                {title}
                            </h4>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            style={{
                                                textDecoration: 'none',
                                                fontSize: 14,
                                                color: 'var(--text-secondary)',
                                                transition: 'color 0.2s',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--orange)'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div
                    style={{
                        borderTop: '1px solid var(--border-primary)',
                        paddingTop: 24,
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 16,
                    }}
                >
                    <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
                        © {new Date().getFullYear()} Skanit. Tous droits réservés.
                    </p>
                    <div style={{ display: 'flex', gap: 16 }}>
                        {['Twitter', 'LinkedIn', 'Instagram'].map((name) => (
                            <a
                                key={name}
                                href="#"
                                style={{
                                    fontSize: 13,
                                    color: 'var(--text-tertiary)',
                                    textDecoration: 'none',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--orange)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-tertiary)'; }}
                            >
                                {name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
