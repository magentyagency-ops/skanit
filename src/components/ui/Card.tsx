'use client';
import { FeatureIcon } from './Icons';

interface CardProps {
    icon?: string;
    title: string;
    description: string;
    badge?: string;
    variant?: 'feature' | 'proof' | 'usecase';
    emoji?: string;
    className?: string;
}

export function Card({ icon, title, description, badge, variant = 'feature', emoji, className = '' }: CardProps) {
    const badgeClass = badge === 'Photos HD' || badge === 'Nouveau' ? 'badge-indigo' : 'badge-orange';

    return (
        <div className={`card ${className}`} style={{ position: 'relative' }}>
            {badge && (
                <span className={`badge ${badgeClass}`} style={{ position: 'absolute', top: 16, right: 16 }}>
                    {badge}
                </span>
            )}
            <div style={{ marginBottom: 16 }}>
                {emoji ? (
                    <span style={{ fontSize: 32 }}>{emoji}</span>
                ) : icon ? (
                    <span
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 44,
                            height: 44,
                            borderRadius: 'var(--radius-md)',
                            background: variant === 'proof' ? 'var(--indigo-glow)' : 'var(--orange-glow)',
                            color: variant === 'proof' ? 'var(--indigo)' : 'var(--orange)',
                        }}
                    >
                        <FeatureIcon name={icon} size={22} />
                    </span>
                ) : null}
            </div>
            <h3 style={{ marginBottom: 8, fontSize: '1.1rem' }}>{title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{description}</p>
        </div>
    );
}
