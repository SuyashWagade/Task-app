import { useLocation, useNavigate } from 'react-router-dom';

const PAGE_TITLES = {
    '/': 'Dashboard',
    '/projects': 'Projects',
    '/tasks': 'All Tasks',
};

function getBreadcrumb(pathname) {
    if (PAGE_TITLES[pathname]) return [PAGE_TITLES[pathname]];
    if (pathname.match(/\/projects\/\d+\/tasks/)) return ['Projects', 'Task Board'];
    if (pathname.match(/\/tasks\/\d+/)) return ['Tasks', 'Task Detail'];
    return ['TaskBoard'];
}

export default function Navbar() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const crumbs = getBreadcrumb(pathname);

    return (
        <header style={{
            height: 56, background: '#fff', borderBottom: '1px solid #DFE1E6',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 24px', position: 'sticky', top: 0, zIndex: 30, flexShrink: 0,
        }}>
            {/* Breadcrumb */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {crumbs.map((crumb, i) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {i > 0 && <span style={{ color: '#B3BAC5', fontSize: 14 }}>›</span>}
                        <span style={{
                            fontSize: 14,
                            fontWeight: i === crumbs.length - 1 ? 600 : 400,
                            color: i === crumbs.length - 1 ? '#172B4D' : '#5E6C84',
                            cursor: i < crumbs.length - 1 ? 'pointer' : 'default',
                        }}
                            onClick={() => {
                                if (i === 0 && crumbs.length > 1) navigate('/projects');
                            }}
                        >{crumb}</span>
                    </span>
                ))}
            </nav>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {/* Search */}
                <div style={{ position: 'relative' }}>
                    <svg style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                        width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8993A4" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text" placeholder="Search tasks..."
                        style={{
                            padding: '6px 12px 6px 30px', border: '1px solid #DFE1E6',
                            borderRadius: 20, fontSize: 13, background: '#F4F5F7',
                            outline: 'none', width: 180, color: '#172B4D',
                            transition: 'border-color 0.15s, background 0.15s',
                        }}
                        onFocus={e => { e.target.style.borderColor = '#0052CC'; e.target.style.background = '#fff'; }}
                        onBlur={e => { e.target.style.borderColor = '#DFE1E6'; e.target.style.background = '#F4F5F7'; }}
                    />
                </div>

                {/* Avatar */}
                <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0052CC, #0747A6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 13, fontWeight: 700,
                    boxShadow: '0 2px 6px rgba(0,82,204,0.35)',
                    cursor: 'pointer',
                }}>A</div>
            </div>
        </header>
    );
}
