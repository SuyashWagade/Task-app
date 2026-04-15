import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTasks } from '../services/taskService';
import { getProject } from '../services/projectService';
import { useApi } from '../hooks/useApi';
import { useAppContext } from '../context/AppContext';
import { createTask } from '../services/taskService';
import { getProjects } from '../services/projectService';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorMessage from '../components/ErrorMessage';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';

const SELECT_STYLE = {
    padding: '6px 10px', border: '1px solid #DFE1E6', borderRadius: 4,
    fontSize: 13, color: '#172B4D', background: '#fff', cursor: 'pointer', outline: 'none',
};

const INPUT_STYLE = {
    padding: '7px 10px', border: '1px solid #DFE1E6', borderRadius: 4,
    fontSize: 14, width: '100%', boxSizing: 'border-box', fontFamily: 'inherit', outline: 'none',
};

function formatDate(d) {
    if (!d) return null;
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(dueDate) {
    return dueDate && new Date(dueDate) < new Date();
}

function TaskModal({ isOpen, onClose, onSubmit, projects, defaultProjectId, loading }) {
    const [form, setForm] = useState({
        title: '', description: '', status: 'Todo', priority: 'Medium',
        dueDate: '', projectId: defaultProjectId || '',
    });
    if (!isOpen) return null;

    const handleSubmit = (e) => { e.preventDefault(); onSubmit({ ...form, projectId: form.projectId ? parseInt(form.projectId) : undefined }); };

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(9,30,66,0.54)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{ background: '#fff', borderRadius: 6, padding: 28, width: 520, maxWidth: '92vw', boxShadow: '0 8px 32px rgba(9,30,66,0.25)' }}>
                <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: '#172B4D' }}>New Task</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>TITLE *</label>
                        <input required style={INPUT_STYLE} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Task title" />
                    </div>
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>DESCRIPTION</label>
                        <textarea rows={2} style={{ ...INPUT_STYLE, resize: 'vertical' }} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>STATUS</label>
                            <select style={{ ...INPUT_STYLE }} value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                                {['Todo', 'InProgress', 'InReview', 'Done'].map(s => <option key={s} value={s}>{s === 'InProgress' ? 'In Progress' : s === 'InReview' ? 'In Review' : s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>PRIORITY</label>
                            <select style={{ ...INPUT_STYLE }} value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}>
                                {['Low', 'Medium', 'High', 'Critical'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>DUE DATE</label>
                            <input type="date" style={INPUT_STYLE} value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))} />
                        </div>
                        {!defaultProjectId && (
                            <div>
                                <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 4 }}>PROJECT</label>
                                <select style={{ ...INPUT_STYLE }} value={form.projectId} onChange={e => setForm(p => ({ ...p, projectId: e.target.value }))}>
                                    <option value="">Select...</option>
                                    {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                        <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
                        <Button type="submit" variant="primary" loading={loading}>Create Task</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function TaskBoard() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const { addNotification } = useAppContext();

    const [statusFilter, setStatusFilter] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortDir, setSortDir] = useState('desc');
    const [page, setPage] = useState(1);
    const [tasks, setTasks] = useState(null);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [allProjects, setAllProjects] = useState([]);

    const pageSize = 10;

    const fetchTasks = useCallback(() => {
        const params = {
            ...(projectId ? { projectId } : {}),
            ...(statusFilter ? { status: statusFilter } : {}),
            ...(priorityFilter ? { priority: priorityFilter } : {}),
            sortBy, sortDir, page, pageSize,
        };
        return getTasks(params).then(res => {
            setTasks(res?.items || res || []);
            setTotalPages(res?.totalPages || 1);
            setTotalCount(res?.totalCount || 0);
            return res;
        });
    }, [projectId, statusFilter, priorityFilter, sortBy, sortDir, page]);

    const { loading, error, refetch } = useApi(fetchTasks, [projectId, statusFilter, priorityFilter, sortBy, sortDir, page]);

    const { data: project } = useApi(
        useCallback(() => projectId ? getProject(projectId) : Promise.resolve(null), [projectId]),
        [projectId]
    );

    useApi(useCallback(() => getProjects().then(setAllProjects), []), []);

    const handleCreate = async (form) => {
        setSaving(true);
        try {
            const payload = { ...form, projectId: projectId ? parseInt(projectId) : form.projectId };
            await createTask(payload);
            addNotification('Task created!');
            setModalOpen(false);
            refetch();
        } catch (e) { addNotification(e.message || 'Failed to create.', 'error'); }
        finally { setSaving(false); }
    };

    const toggleSort = (field) => {
        if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortBy(field); setSortDir('asc'); }
        setPage(1);
    };

    const SortBtn = ({ field, label }) => (
        <button onClick={() => toggleSort(field)} style={{ padding: '5px 10px', fontSize: 12, border: '1px solid #DFE1E6', borderRadius: 4, background: sortBy === field ? '#DEEBFF' : '#fff', color: sortBy === field ? '#0052CC' : '#5E6C84', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {label} {sortBy === field && (sortDir === 'asc' ? '↑' : '↓')}
        </button>
    );

    const tasksList = tasks || [];

    return (
        <div style={{ maxWidth: 1100 }}>
            <PageHeader
                title={project ? project.name : 'All Tasks'}
                subtitle={`${totalCount} task${totalCount !== 1 ? 's' : ''}`}
                action={<Button variant="primary" onClick={() => setModalOpen(true)}>+ New Task</Button>}
            />

            {/* Filters & Sort */}
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, background: '#fff', border: '1px solid #DFE1E6', borderRadius: 4, padding: '12px 16px', marginBottom: 16 }}>
                <select style={SELECT_STYLE} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
                    <option value="">All Statuses</option>
                    <option value="Todo">To Do</option>
                    <option value="InProgress">In Progress</option>
                    <option value="InReview">In Review</option>
                    <option value="Done">Done</option>
                </select>
                <select style={SELECT_STYLE} value={priorityFilter} onChange={e => { setPriorityFilter(e.target.value); setPage(1); }}>
                    <option value="">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                </select>
                <div style={{ display: 'flex', gap: 6, marginLeft: 'auto', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: '#5E6C84', fontWeight: 600 }}>Sort:</span>
                    <SortBtn field="dueDate" label="Due Date" />
                    <SortBtn field="priority" label="Priority" />
                    <SortBtn field="createdAt" label="Created" />
                    {(statusFilter || priorityFilter) && (
                        <button onClick={() => { setStatusFilter(''); setPriorityFilter(''); setPage(1); }} style={{ fontSize: 12, color: '#0052CC', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Clear</button>
                    )}
                </div>
            </div>

            {/* Task List */}
            {loading && !tasks ? <SkeletonLoader type="rows" count={6} /> : error && !tasks ? <ErrorMessage message={error} onRetry={refetch} /> : tasksList.length === 0 ? (
                <EmptyState
                    icon={<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0052CC" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
                    title="No tasks found"
                    description="Try adjusting filters or create a new task."
                    action={<Button variant="primary" onClick={() => setModalOpen(true)}>Create Task</Button>}
                />
            ) : (
                <div style={{ background: '#fff', border: '1px solid #DFE1E6', borderRadius: 4, overflow: 'hidden' }}>
                    {/* Header row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 0, padding: '10px 16px', borderBottom: '2px solid #F4F5F7', fontSize: 11, fontWeight: 700, color: '#5E6C84', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        <span>Task</span><span>Status</span><span>Priority</span><span>Due Date</span>
                    </div>
                    {tasksList.map((task, i) => {
                        const overdue = isOverdue(task.dueDate) && task.status !== 'Done';
                        return (
                            <div key={task.id} onClick={() => navigate(`/tasks/${task.id}`)}
                                style={{ display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 0, padding: '12px 16px', borderBottom: i < tasksList.length - 1 ? '1px solid #F4F5F7' : 'none', cursor: 'pointer', alignItems: 'center', background: overdue ? '#FFFAE6' : undefined }}
                                onMouseEnter={e => e.currentTarget.style.background = overdue ? '#FFF0B3' : '#F4F5F7'}
                                onMouseLeave={e => e.currentTarget.style.background = overdue ? '#FFFAE6' : 'transparent'}
                            >
                                <div style={{ overflow: 'hidden' }}>
                                    <span style={{ fontSize: 14, fontWeight: 500, color: '#172B4D', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{task.title}</span>
                                    {task.projectName && <span style={{ fontSize: 11, color: '#5E6C84', display: 'block', marginTop: 2 }}>{task.projectName}</span>}
                                </div>
                                <div><StatusBadge status={task.status} /></div>
                                <div><PriorityBadge priority={task.priority} /></div>
                                <div style={{ fontSize: 13, color: overdue ? '#DE350B' : '#5E6C84', fontWeight: overdue ? 600 : 400 }}>
                                    {formatDate(task.dueDate) || '—'}
                                    {overdue && <span style={{ fontSize: 11, display: 'block', color: '#DE350B' }}>Overdue</span>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16 }}>
                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '6px 12px', fontSize: 13, border: '1px solid #DFE1E6', borderRadius: 4, cursor: page === 1 ? 'not-allowed' : 'pointer', opacity: page === 1 ? 0.4 : 1, background: '#fff' }}>← Prev</button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => setPage(p)} style={{ width: 32, height: 32, fontSize: 13, border: '1px solid #DFE1E6', borderRadius: 4, cursor: 'pointer', background: page === p ? '#0052CC' : '#fff', color: page === p ? '#fff' : '#172B4D', fontWeight: page === p ? 700 : 400 }}>{p}</button>
                    ))}
                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '6px 12px', fontSize: 13, border: '1px solid #DFE1E6', borderRadius: 4, cursor: page === totalPages ? 'not-allowed' : 'pointer', opacity: page === totalPages ? 0.4 : 1, background: '#fff' }}>Next →</button>
                </div>
            )}

            <TaskModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleCreate} projects={allProjects} defaultProjectId={projectId} loading={saving} />
        </div>
    );
}
