import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
    { to: '/', label: 'Dashboard', icon: HomeIcon },
    { to: '/projects', label: 'Projects', icon: FolderIcon },
];

export default function Sidebar() {
    return (
        <aside className="w-60 min-h-screen bg-[#1e40af] flex flex-col shadow-xl">
            {/* Logo */}
            <div className="px-5 py-5 border-b border-blue-700/50">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-white font-bold text-base leading-tight">TaskBoard</p>
                        <p className="text-blue-200 text-xs">Project Manager</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider px-2 mb-2">Menu</p>
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink key={to} to={to} end={to === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
              ${isActive
                                ? 'bg-white text-blue-700 shadow-sm'
                                : 'text-blue-100 hover:bg-blue-700/50 hover:text-white'
                            }`
                        }>
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-blue-700/50">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">A</div>
                    <div>
                        <p className="text-white text-sm font-medium">Admin</p>
                        <p className="text-blue-300 text-xs">Manager</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

function HomeIcon({ className }) {
    return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
    );
}
function FolderIcon({ className }) {
    return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
    );
}
