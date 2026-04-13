'use client';

export function PhoneMockup() {
    return (
        <div
            style={{
                width: 280,
                height: 560,
                borderRadius: 40,
                background: 'var(--bg-tertiary)',
                border: '3px solid var(--border-primary)',
                padding: 12,
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
        >
            {/* Notch */}
            <div
                style={{
                    width: 120,
                    height: 28,
                    background: 'var(--bg-primary)',
                    borderRadius: '0 0 18px 18px',
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 5,
                }}
            />
            {/* Screen */}
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 28,
                    background: 'var(--bg-primary)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {/* Status bar */}
                <div style={{ padding: '32px 16px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>12:30</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                        <div style={{ width: 14, height: 8, borderRadius: 2, background: 'var(--text-tertiary)' }} />
                        <div style={{ width: 14, height: 8, borderRadius: 2, background: 'var(--text-tertiary)' }} />
                    </div>
                </div>
                {/* App header */}
                <div style={{ padding: '8px 16px 12px', borderBottom: '1px solid var(--border-primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <span style={{ fontSize: 8, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>La Belle Assiette</span>
                            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>Notre carte</p>
                        </div>
                        <span className="badge badge-mint" style={{ fontSize: 9, padding: '2px 8px' }}>Table 7</span>
                    </div>
                </div>
                {/* Menu items */}
                <div style={{ flex: 1, overflow: 'hidden', padding: '8px 12px' }}>
                    {/* Category */}
                    <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--orange)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Entrées</p>
                    {[
                        { name: 'Tartare de Saumon', price: '14 €', tag: 'Populaire' },
                        { name: 'Burrata & Tomates', price: '12 €', tag: null },
                        { name: 'Velouté du Jour', price: '9 €', tag: null },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '8px 10px',
                                marginBottom: 6,
                                borderRadius: 'var(--radius-sm)',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-secondary)',
                            }}
                        >
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</p>
                                <p style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{item.price}</p>
                            </div>
                            {item.tag && (
                                <span
                                    style={{
                                        fontSize: 8,
                                        padding: '2px 6px',
                                        borderRadius: 'var(--radius-full)',
                                        background: 'var(--indigo-glow)',
                                        color: 'var(--indigo)',
                                        border: '1px solid rgba(129,140,248,0.2)',
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.tag}
                                </span>
                            )}
                        </div>
                    ))}
                    <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--orange)', margin: '12px 0 8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Plats</p>
                    {[
                        { name: 'Filet de Bœuf', price: '28 €', tag: 'Populaire' },
                        { name: 'Risotto Champignons', price: '19 €', tag: null },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '8px 10px',
                                marginBottom: 6,
                                borderRadius: 'var(--radius-sm)',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-secondary)',
                            }}
                        >
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</p>
                                <p style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{item.price}</p>
                            </div>
                            {item.tag && (
                                <span
                                    style={{
                                        fontSize: 8,
                                        padding: '2px 6px',
                                        borderRadius: 'var(--radius-full)',
                                        background: 'var(--indigo-glow)',
                                        color: 'var(--indigo)',
                                        border: '1px solid rgba(129,140,248,0.2)',
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.tag}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
                {/* Bottom CTA */}
            </div>
        </div>
    );
}

export function DashboardMockup() {
    return (
        <div
            style={{
                width: '100%',
                maxWidth: 600,
                borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-primary)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
            }}
        >
            {/* Title bar */}
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E' }} />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Dashboard — La Belle Assiette</span>
                <div />
            </div>
            {/* Dashboard content */}
            <div style={{ padding: 20 }}>
                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
                    {[
                        { label: 'Tables actives', value: '12/18', color: 'var(--orange)' },
                        { label: 'Commandes en cours', value: '8', color: 'var(--indigo)' },
                        { label: 'CA du jour', value: '—', color: 'var(--text-primary)' },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            style={{
                                padding: '14px 12px',
                                borderRadius: 'var(--radius-md)',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-secondary)',
                                textAlign: 'center',
                            }}
                        >
                            <p style={{ fontSize: 20, fontWeight: 800, color: stat.color }}>{stat.value}</p>
                            <p style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 4 }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
                {/* Menu management */}
                <div style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)', overflow: 'hidden' }}>
                    <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>Gestion du menu</span>
                        <span className="badge badge-mint" style={{ fontSize: 9 }}>En direct</span>
                    </div>
                    {[
                        { name: 'Tartare de Saumon', price: '14 €', active: true },
                        { name: 'Filet de Bœuf', price: '28 €', active: true },
                        { name: 'Tarte Tatin', price: '11 €', active: false },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '10px 14px',
                                borderBottom: '1px solid var(--border-secondary)',
                            }}
                        >
                            <span style={{ fontSize: 12, color: item.active ? 'var(--text-primary)' : 'var(--text-tertiary)', textDecoration: item.active ? 'none' : 'line-through' }}>{item.name}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>{item.price}</span>
                                <div
                                    style={{
                                        width: 36,
                                        height: 20,
                                        borderRadius: 'var(--radius-full)',
                                        background: item.active ? 'var(--orange)' : 'var(--bg-tertiary)',
                                        position: 'relative',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 16,
                                            height: 16,
                                            borderRadius: '50%',
                                            background: '#fff',
                                            position: 'absolute',
                                            top: 2,
                                            left: item.active ? 18 : 2,
                                            transition: 'left 0.2s',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function KDSMockup() {
    return (
        <div
            style={{
                width: '100%',
                maxWidth: 600,
                borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-primary)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
            }}
        >
            {/* Title bar */}
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>🍳 Écran Cuisine</span>
                <div style={{ display: 'flex', gap: 8 }}>
                    <span className="badge badge-mint" style={{ fontSize: 9 }}>En direct</span>
                    <span className="badge badge-indigo" style={{ fontSize: 9 }}>3 en attente</span>
                </div>
            </div>
            {/* Tickets */}
            <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
                {[
                    { table: 'Table 3', time: '2 min', items: ['Tartare Saumon', 'Filet de Bœuf'], status: 'new' },
                    { table: 'Table 7', time: '5 min', items: ['Risotto', 'Burrata'], status: 'cooking' },
                    { table: 'Table 12', time: '8 min', items: ['Velouté', 'Tarte Tatin'], status: 'ready' },
                ].map((ticket, i) => (
                    <div
                        key={i}
                        style={{
                            borderRadius: 'var(--radius-md)',
                            border: `2px solid ${ticket.status === 'new' ? 'var(--orange)' : ticket.status === 'cooking' ? 'var(--orange-subtle)' : 'var(--indigo)'}`,
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                padding: '8px 12px',
                                background: ticket.status === 'new' ? 'var(--orange-glow)' : ticket.status === 'cooking' ? 'rgba(245,158,11,0.08)' : 'var(--indigo-glow)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>{ticket.table}</span>
                            <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{ticket.time}</span>
                        </div>
                        <div style={{ padding: '8px 12px' }}>
                            {ticket.items.map((item, j) => (
                                <p key={j} style={{ fontSize: 11, color: 'var(--text-secondary)', padding: '3px 0', borderBottom: j < ticket.items.length - 1 ? '1px solid var(--border-secondary)' : 'none' }}>
                                    {item}
                                </p>
                            ))}
                        </div>
                        <div style={{ padding: '6px 12px' }}>
                            <div
                                style={{
                                    padding: '4px 8px',
                                    borderRadius: 'var(--radius-sm)',
                                    background: ticket.status === 'ready' ? 'var(--indigo)' : 'var(--bg-secondary)',
                                    color: ticket.status === 'ready' ? '#fff' : 'var(--text-tertiary)',
                                    fontSize: 10,
                                    fontWeight: 600,
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}
                            >
                                {ticket.status === 'new' ? '🔥 Nouvelle' : ticket.status === 'cooking' ? '⏳ En cours' : '✅ Prêt'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function QRMockup() {
    return (
        <div
            style={{
                width: 160,
                height: 220,
                borderRadius: 16,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-primary)',
                padding: '24px 16px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}
        >
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 10,
                background: 'var(--orange)',
            }} />
            
            <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Table 7</span>
            </div>

            <div style={{
                width: 100,
                height: 100,
                background: '#fff',
                borderRadius: 8,
                padding: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-primary)',
            }}>
                <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100" height="100" rx="4" fill="white"/>
                    <path d="M10 10H40V40H10V10ZM20 20V30H30V20H20Z" fill="black"/>
                    <path d="M60 10H90V40H60V10ZM70 20V30H80V20H70Z" fill="black"/>
                    <path d="M10 60H40V90H10V60ZM20 70V80H30V70H20Z" fill="black"/>
                    <rect x="45" y="10" width="10" height="40" fill="black"/>
                    <rect x="45" y="60" width="10" height="30" fill="black"/>
                    <rect x="10" y="45" width="30" height="10" fill="black"/>
                    <rect x="60" y="45" width="30" height="10" fill="black"/>
                    <path d="M60 60H75V75H60V60Z" fill="black"/>
                    <path d="M80 80H90V90H80V80Z" fill="black"/>
                    <rect x="80" y="60" width="10" height="10" fill="black"/>
                    <rect x="60" y="80" width="10" height="10" fill="black"/>
                    <rect x="70" y="70" width="10" height="10" fill="black"/>
                </svg>
            </div>

            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--orange)', textAlign: 'center', lineHeight: 1.2 }}>
                Scannez pour<br />commander
            </p>
        </div>
    );
}
