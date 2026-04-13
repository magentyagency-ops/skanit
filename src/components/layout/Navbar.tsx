'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

import { FeatureIcon } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

const navLinks = [
    { href: '/#produit', label: 'Produit' },
    { href: '/fonctionnalites', label: 'Fonctionnalités' },
    { href: '/#restaurateurs', label: 'Restaurateurs' },
    { href: '/tarifs', label: 'Tarifs' },
    { href: '/#faq', label: 'FAQ' },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    return (
        <>
            <header
                className="glass"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    padding: scrolled ? '12px 0' : '18px 0',
                    transition: 'padding 0.3s var(--ease-out)',
                    borderBottom: '1px solid var(--glass-border)',
                }}
            >
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                        <img 
                            src="/logo-skanit.png" 
                            alt="Skanit logo" 
                            style={{ 
                                height: scrolled ? 32 : 40,
                                width: 'auto',
                                transition: 'height 0.3s var(--ease-out)',
                            }} 
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="desktop-only">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    textDecoration: 'none',
                                    padding: '8px 14px',
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    borderRadius: 'var(--radius-sm)',
                                    transition: 'color 0.2s, background 0.2s',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = 'var(--text-primary)';
                                    e.currentTarget.style.background = 'var(--bg-secondary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = 'var(--text-secondary)';
                                    e.currentTarget.style.background = 'transparent';
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="desktop-only">

                        <Button href="/#produit" variant="ghost" size="sm">Voir le produit</Button>
                        <Button href="/demo" variant="primary" size="sm">Demander une démo</Button>
                    </div>

                    {/* Mobile menu button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="mobile-only">

                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Menu"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 38,
                                height: 38,
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-primary)',
                                background: 'transparent',
                                cursor: 'pointer',
                                color: 'var(--text-primary)',
                            }}
                        >
                            <FeatureIcon name={mobileOpen ? 'close' : 'menu'} size={20} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile overlay */}
            <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}>
                <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    style={{
                        position: 'absolute',
                        top: 18,
                        right: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 44,
                        height: 44,
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-primary)',
                        background: 'transparent',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                    }}
                >
                    <FeatureIcon name="close" size={24} />
                </button>
                {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                        {link.label}
                    </Link>
                ))}
                <div style={{ marginTop: 24 }}>
                    <Button href="/demo" variant="primary" onClick={() => setMobileOpen(false)}>
                        Demander une démo
                    </Button>
                </div>
            </div>

            <style jsx>{`
        @media (min-width: 1024px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 1023px) {
          .desktop-only { display: none !important; }
        }
      `}</style>
        </>
    );
}
