'use client';
import { useState } from 'react';

interface TabsProps {
    tabs: { id: string; label: string }[];
    children: React.ReactNode[];
    defaultTab?: number;
}

export function Tabs({ tabs, children, defaultTab = 0 }: TabsProps) {
    const [active, setActive] = useState(defaultTab);

    return (
        <div>
            <div
                style={{
                    display: 'inline-flex',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-full)',
                    padding: 4,
                    position: 'relative',
                    marginBottom: 40,
                }}
            >
                {tabs.map((tab, i) => (
                    <button
                        key={tab.id}
                        onClick={() => setActive(i)}
                        style={{
                            padding: '10px 24px',
                            borderRadius: 'var(--radius-full)',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: 15,
                            fontWeight: 600,
                            fontFamily: 'var(--font-body)',
                            background: active === i ? 'var(--orange)' : 'transparent',
                            color: active === i ? 'var(--text-inverse)' : 'var(--text-secondary)',
                            transition: 'all 0.3s var(--ease-out)',
                            position: 'relative',
                            zIndex: 1,
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div style={{ position: 'relative' }}>
                {children.map((child, i) => (
                    <div
                        key={i}
                        style={{
                            display: active === i ? 'block' : 'none',
                            animation: active === i ? 'fadeIn 0.3s ease-out' : 'none',
                        }}
                    >
                        {child}
                    </div>
                ))}
            </div>
            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
