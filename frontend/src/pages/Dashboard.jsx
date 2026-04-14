import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { getDashboardSummary } from '../services/dashboardService';
import Loader from '../components/common/Loader';
import Card from '../components/common/Card';

function StatCard({ label, value, color, icon }) {
    return (
        <Card className="p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                {icon}
            </div>
            <div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-sm text-gray-500">{label}</p>
            </div>
        </Card>
    );
}

export default function Dashboard() {
    const navigate = useNavigate();
    const { data, loading, error, execute } = useApi(useCallback(getDashboardSummary, []));

    useEffect(() => { execute(); }, [execute]);

    if (loading) return <Loader />;
    if (error) return (
        <div className="flex items-center justify-center h-64">
            <div className="text-center">
                <p className="text-red-500 font-medium mb-2">Failed to load dashboard</p>
                <p className="text-sm text-gray-400">{error}</p>
                <button onClick={() => execute()} className="mt-4 text-sm text-blue-600 hover:underline">Retry</button>
            </div>
        </div>
    );

    const summary = data;
    if (!summary) return null;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Welcome back 👋</h2>
                <p className="text-gray-500 text-sm mt-1">Here's what's happening with your projects today.</p>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total Projects" value={summary.totalProjects}
                    color="bg-blue-100"
                    icon={<svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" /></svg>}
                />
                <StatCard label="Total Tasks" value={summary.totalTasks}
                    color="bg-indigo-100"
                    icon={<svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
                />
                <StatCard label="In Progress" value={summary.inProgressCount}
                    color="bg-yellow-100"
                    icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
                <StatCard label="Overdue" value={summary.overdueCount}
                    color={summary.overdueCount > 0 ? 'bg-red-100' : 'bg-emerald-100'}
                    icon={<svg className={`w-6 h-6 ${summary.overdueCount > 0 ? 'text-red-500' : 'text-emerald-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
                />
            </div>

            {/* Task Status Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="p-5 lg:col-span-2">
                    <h3 className="text-base font-semibold text-gray-800 mb-4">Tasks by Status</h3>
                    <div className="space-y-3">
                        {[
                            { label: 'To Do', value: summary.todoCount, total: summary.totalTasks, color: 'bg-gray-400' },
                            { label: 'In Progress', value: summary.inProgressCount, total: summary.totalTasks, color: 'bg-blue-500' },
                            { label: 'In Review', value: summary.inReviewCount, total: summary.totalTasks, color: 'bg-purple-500' },
                            { label: 'Done', value: summary.doneCount, total: summary.totalTasks, color: 'bg-emerald-500' },
                        ].map(({ label, value, total, color }) => {
                            const pct = total > 0 ? Math.round((value / total) * 100) : 0;
                            return (
                                <div key={label}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm text-gray-600">{label}</span>
                                        <span className="text-sm font-semibold text-gray-800">{value} <span className="text-gray-400 font-normal">({pct}%)</span></span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2">
                                        <div className={`h-2 rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                {/* Recent Projects */}
                <Card className="p-5">
                    <h3 className="text-base font-semibold text-gray-800 mb-4">Recent Projects</h3>
                    <div className="space-y-3">
                        {summary.recentProjects?.length === 0 && (
                            <p className="text-sm text-gray-400">No projects yet.</p>
                        )}
                        {summary.recentProjects?.map(p => (
                            <div key={p.id}
                                onClick={() => navigate(`/projects/${p.id}/tasks`)}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                <div>
                                    <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{p.name}</p>
                                    <p className="text-xs text-gray-400">{p.doneCount}/{p.taskCount} tasks done</p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                                    {p.taskCount > 0 ? Math.round((p.doneCount / p.taskCount) * 100) : 0}%
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
