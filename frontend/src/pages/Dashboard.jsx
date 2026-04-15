import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { getDashboardSummary } from '../services/dashboardService';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorMessage from '../components/ErrorMessage';
import PageHeader from '../components/PageHeader';

const CARD = {
    background: '#fff', borderRadius: 6, boxShadow: '0 1px 3px rgba(9,30,66,0.1), 0 0 0 1px rgba(9,30,66,0.06)',
    padding: 20, border: '1px solid #DFE1E6', transition: 'box-shadow 0.15s',
};

function StatCard({ label, value, bg, iconColor, svgPath, highlight }) {
    return (
        <div style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 16, borderLeft: highlight ? '3px solid #DE350B' : undefined }}>
            <div style={{ width: 46, height: 46, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{svgPath}</svg>
            </div>
            <div>
                <p style={{ margin: 0, fontSize: 30, fontWeight: 800, color: highlight ? '#DE350B' : '#172B4D', lineHeight: 1, letterSpacing: '-1px' }}>{value ?? 0}</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#5E6C84', fontWeight: 500 }}>{label}</p>
            </div>
        </div>
    );
}

const STATUS_BARS = [
    { key: 'todoCount', label: 'To Do', color: '#5E6C84', bg: 'rgba(94,108,132,0.12)' },
    { key: 'inProgressCount', label: 'In Progress', color: '#0052CC', bg: 'rgba(0,82,204,0.12)' },
    { key: 'inReviewCount', label: 'In Review', color: '#6554C0', bg: 'rgba(101,84,192,0.12)' },
    { key: 'doneCount', label: 'Done', color: '#00875A', bg: 'rgba(0,135,90,0.12)' },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const { data: summary, loading, error, refetch } = useApi(() => getDashboardSummary());

    if (loading) return (
        <div style={{ maxWidth: 1100 }}>
            <PageHeader title="Welcome back 👋" subtitle="Loading your dashboard..." />
            <SkeletonLoader type="stat-cards" />
            <div style={{ marginTop: 24 }}>
                <SkeletonLoader type="card" />
            </div>
        </div>
    );
    if (error) return <ErrorMessage message={error} onRetry={refetch} />;
    if (!summary) return null;

    const total = summary.totalTasks || 0;

    return (
        <div style={{ maxWidth: 1100 }}>
            <PageHeader title="Welcome back 👋" subtitle="Here's what's happening with your projects today." />

            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
                <StatCard label="Total Projects" value={summary.totalProjects} bg="#DEEBFF" iconColor="#0052CC"
                    svgPath={<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />} />
                <StatCard label="Total Tasks" value={summary.totalTasks} bg="#EAE6FF" iconColor="#6554C0"
                    svgPath={<><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><path d="M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></>} />
                <StatCard label="Overdue" value={summary.overdueCount} bg="#FFEBE6" iconColor="#DE350B"
                    highlight={summary.overdueCount > 0}
                    svgPath={<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />} />
                <StatCard label="Due in 7 Days" value={summary.dueSoonCount ?? 0} bg="#E3FCEF" iconColor="#00875A"
                    svgPath={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>} />
            </div>

            {/* Bottom Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
                {/* Status Progress Bars */}
                <div style={CARD}>
                    <h3 style={{ margin: '0 0 18px', fontSize: 15, fontWeight: 700, color: '#172B4D' }}>Tasks by Status</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {STATUS_BARS.map(({ key, label, color, bg }) => {
                            const val = summary[key] || 0;
                            const pct = total > 0 ? Math.round((val / total) * 100) : 0;
                            return (
                                <div key={key}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                                        <span style={{ color: '#172B4D', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
                                            {label}
                                        </span>
                                        <span style={{ color: '#5E6C84', fontWeight: 500 }}>{val} <span style={{ color: '#B3BAC5', fontWeight: 400 }}>/ {total} ({pct}%)</span></span>
                                    </div>
                                    <div style={{ height: 8, background: bg, borderRadius: 8, overflow: 'hidden' }}>
                                        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 8, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Projects */}
                <div style={CARD}>
                    <h3 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 700, color: '#172B4D' }}>Recent Projects</h3>
                    {!summary.recentProjects?.length ? (
                        <p style={{ fontSize: 13, color: '#5E6C84', margin: 0, fontStyle: 'italic' }}>No projects yet.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {summary.recentProjects.map(p => {
                                const pct = p.taskCount > 0 ? Math.round((p.doneCount / p.taskCount) * 100) : 0;
                                return (
                                    <div key={p.id} onClick={() => navigate(`/projects/${p.id}/tasks`)}
                                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 8px', borderRadius: 6, cursor: 'pointer', transition: 'background 0.12s' }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#F4F5F7'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <div>
                                            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#172B4D' }}>{p.name}</p>
                                            <p style={{ margin: '2px 0 0', fontSize: 11, color: '#5E6C84' }}>{p.doneCount}/{p.taskCount} tasks done</p>
                                        </div>
                                        <div style={{ position: 'relative', width: 36, height: 36, flexShrink: 0 }}>
                                            <svg viewBox="0 0 36 36" width="36" height="36" style={{ transform: 'rotate(-90deg)' }}>
                                                <circle cx="18" cy="18" r="14" fill="none" stroke="#DEEBFF" strokeWidth="3" />
                                                <circle cx="18" cy="18" r="14" fill="none" stroke="#0052CC" strokeWidth="3"
                                                    strokeDasharray={`${pct * 0.879} 100`} strokeLinecap="round" />
                                            </svg>
                                            <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#0052CC' }}>{pct}%</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
