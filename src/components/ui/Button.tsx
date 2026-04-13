'use client';
import Link from 'next/link';
import { FeatureIcon } from './Icons';

interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    onClick?: () => void;
    icon?: string;
    loading?: boolean;
    type?: 'button' | 'submit';
    className?: string; // Additional classes
    style?: React.CSSProperties; // Inline styles
}

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    href,
    onClick,
    icon,
    loading = false,
    type = 'button',
    className = '',
    style,
}: ButtonProps) {
    const classes = `btn btn-${variant} ${size !== 'md' ? `btn-${size}` : ''} ${loading ? 'btn-loading' : ''} ${className}`;

    const content = (
        <>
            {loading && <span className="spinner" />}
            {!loading && icon && <FeatureIcon name={icon} size={16} />}
            {children}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes} style={style}>
                {content}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} disabled={loading} style={style}>
            {content}
        </button>
    );
}
