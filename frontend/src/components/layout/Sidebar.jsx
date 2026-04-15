import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
    {
        to: '/', end: true, label: 'Dashboard',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
        ),
    },
    {
        to: '/projects', end: false, label: 'Projects',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
            </svg>
        ),
    },
];

// Inline SVG kanban logo
function LogoIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" style={{ flexShrink: 0 }}>
            <rect width="32" height="32" rx="6" fill="white" opacity="0.95" />
            <rect x="5" y="6" width="6" height="5" rx="1" fill="#0052CC" />
            <rect x="13" y="6" width="6" height="5" rx="1" fill="#0052CC" />
            <rect x="21" y="6" width="6" height="5" rx="1" fill="#0052CC" />
            <rect x="5" y="13" width="6" height="5" rx="1" fill="#0052CC" />
            <rect x="13" y="13" width="6" height="5" rx="1" fill="#0052CC" opacity="0.6" />
            <rect x="21" y="13" width="6" height="5" rx="1" fill="#0052CC" opacity="0.25" />
            <polyline points="22.5,15.5 24,17.2 27,14" stroke="#0052CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="5" y="20" width="6" height="5" rx="1" fill="#0052CC" opacity="0.4" />
            <rect x="13" y="20" width="6" height="5" rx="1" fill="#0052CC" />
        </svg>
    );
}

const HOVER_STYLE = 'rgba(255,255,255,0.08)';
const ACTIVE_STYLE = 'rgba(255,255,255,0.2)';

export default function Sidebar() {
    return (
        <aside style={{
            width: 240, minHeight: '100vh',
            background: 'linear-gradient(180deg, #0052CC 0%, #0747A6 100%)',
            display: 'flex', flexDirection: 'column', flexShrink: 0,
            boxShadow: '2px 0 8px rgba(9,30,66,0.12)',
        }}>
            {/* Logo */}
            <div style={{ padding: '18px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <LogoIcon />
                    <div>
                        <p style={{ margin: 0, color: '#fff', fontWeight: 800, fontSize: 16, letterSpacing: '-0.3px', lineHeight: 1.2 }}>TaskBoard</p>
                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.55)', fontSize: 11, lineHeight: 1.4 }}>Project Manager</p>
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: '16px 10px 12px' }}>
                <p style={{ margin: '0 0 8px 10px', color: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Main Menu</p>
                {NAV_ITEMS.map(({ to, end, label, icon }) => (
                    <NavLink
                        key={to} to={to} end={end}
                        style={({ isActive }) => ({
                            display: 'flex', alignItems: 'center', gap: 10,
                            padding: '10px 12px', borderRadius: 6, marginBottom: 3,
                            textDecoration: 'none', fontSize: 14, fontWeight: isActive ? 700 : 500,
                            color: isActive ? '#fff' : 'rgba(255,255,255,0.82)',
                            background: isActive ? ACTIVE_STYLE : 'transparent',
                            boxShadow: isActive ? 'inset 0 0 0 1px rgba(255,255,255,0.15)' : 'none',
                            transition: 'all 0.12s',
                        })}
                        onMouseEnter={e => {
                            if (!e.currentTarget.getAttribute('aria-current'))
                                e.currentTarget.style.background = HOVER_STYLE;
                        }}
                        onMouseLeave={e => {
                            if (!e.currentTarget.getAttribute('aria-current'))
                                e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        {icon}
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div style={{ padding: '14px 20px 18px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        border: '2px solid rgba(255,255,255,0.35)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', fontSize: 13, fontWeight: 700,
                    }}>A</div>
                    <div>
                        <p style={{ margin: 0, color: '#fff', fontSize: 13, fontWeight: 600 }}>Admin</p>
                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Manager</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
