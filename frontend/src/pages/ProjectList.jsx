import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { getProjects, createProject, updateProject, deleteProject } from '../services/projectService';
import { useAppContext } from '../context/AppContext';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorMessage from '../components/ErrorMessage';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';

const CARD_BASE = {
    background: '#fff', borderRadius: 6, border: '1px solid #DFE1E6',
    boxShadow: '0 1px 3px rgba(9,30,66,0.08)', padding: 20,
    display: 'flex', flexDirection: 'column', gap: 12,
    transition: 'box-shadow 0.15s, transform 0.15s',
};

const STATUS_META = {
    Todo: { color: '#5E6C84', bg: '#F4F5F7', label: 'Todo' },
    InProgress: { color: '#0052CC', bg: '#DEEBFF', label: 'In Progress' },
    InReview: { color: '#6554C0', bg: '#EAE6FF', label: 'In Review' },
    Done: { color: '#006644', bg: '#E3FCEF', label: 'Done' },
};

const INPUT_STYLE = {
    padding: '8px 12px', border: '2px solid #DFE1E6', borderRadius: 4,
    fontSize: 14, width: '100%', boxSizing: 'border-box', fontFamily: 'inherit',
    outline: 'none', transition: 'border-color 0.15s', color: '#172B4D',
};

function ProjectCard({ project, onEdit, onDelete }) {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState(false);
    const createdDate = project.createdAt
        ? new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '';
    const counts = project.statusCounts || {};
    const totalTasks = Object.values(counts).reduce((a, b) => a + b, 0);

    return (
        <div
            style={{
                ...CARD_BASE,
                boxShadow: hovered ? '0 4px 14px rgba(9,30,66,0.14)' : CARD_BASE.boxShadow,
                transform: hovered ? 'translateY(-2px)' : 'none',
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Clickable top area */}
            <div onClick={() => navigate(`/projects/${project.id}/tasks`)} style={{ cursor: 'pointer', flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0052CC', lineHeight: 1.3, marginBottom: 4 }}>
                    {project.name}
                </h3>
                {project.description
                    ? <p style={{ margin: 0, fontSize: 13, color: '#5E6C84', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{project.description}</p>
                    : <p style={{ margin: 0, fontSize: 13, color: '#B3BAC5', fontStyle: 'italic' }}>No description</p>
                }
            </div>

            {/* Status pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {Object.entries(STATUS_META).map(([key, meta]) => {
                    const count = counts[key] || 0;
                    if (!count) return null;
                    return (
                        <span key={key} style={{ fontSize: 11, fontWeight: 600, padding: '2px 9px', borderRadius: 10, background: meta.bg, color: meta.color }}>
                            {count} {meta.label}
                        </span>
                    );
                })}
                {totalTasks === 0 && <span style={{ fontSize: 12, color: '#B3BAC5' }}>No tasks yet</span>}
            </div>

            {/* Footer */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F4F5F7', paddingTop: 10 }}>
                <span style={{ fontSize: 11, color: '#B3BAC5' }}>Created {createdDate}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                    <button
                        onClick={() => onEdit(project)}
                        style={{ padding: '4px 10px', fontSize: 12, color: '#0052CC', border: '1px solid #0052CC', borderRadius: 4, background: '#fff', cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit' }}
                    >Edit</button>
                    <button
                        onClick={() => onDelete(project)}
                        style={{ padding: '4px 10px', fontSize: 12, color: '#DE350B', border: '1px solid #DE350B', borderRadius: 4, background: '#fff', cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit' }}
                    >Delete</button>
                </div>
            </div>
        </div>
    );
}

function ProjectModal({ isOpen, onClose, onSubmit, initialData, loading }) {
    const [form, setForm] = useState({ name: initialData?.name || '', description: initialData?.description || '' });
    const [errors, setErrors] = useState({});
    if (!isOpen) return null;

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Project name is required';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        onSubmit(form);
    };

    const focusStyle = { borderColor: '#0052CC' };

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(9,30,66,0.54)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{ background: '#fff', borderRadius: 8, padding: 28, width: 500, maxWidth: '92vw', boxShadow: '0 12px 40px rgba(9,30,66,0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#172B4D' }}>{initialData ? 'Edit Project' : 'New Project'}</h3>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5E6C84', padding: 4 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Project Name *</label>
                        <input
                            style={{ ...INPUT_STYLE, ...(errors.name ? { borderColor: '#DE350B' } : {}) }}
                            value={form.name}
                            onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors({}); }}
                            onFocus={e => !errors.name && (e.target.style.borderColor = '#0052CC')}
                            onBlur={e => !errors.name && (e.target.style.borderColor = '#DFE1E6')}
                            placeholder="e.g. Website Redesign"
                        />
                        {errors.name && <span style={{ fontSize: 11, color: '#DE350B', marginTop: 4, display: 'block' }}>{errors.name}</span>}
                    </div>
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Description</label>
                        <textarea
                            rows={3}
                            style={{ ...INPUT_STYLE, resize: 'vertical' }}
                            value={form.description}
                            onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            onFocus={e => (e.target.style.borderColor = '#0052CC')}
                            onBlur={e => (e.target.style.borderColor = '#DFE1E6')}
                            placeholder="What is this project about?"
                        />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                        <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
                        <Button type="submit" variant="primary" loading={loading}>{initialData ? 'Save Changes' : 'Create Project'}</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function ProjectList() {
    const { addNotification } = useAppContext();
    const [projects, setProjects] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [saving, setSaving] = useState(false);

    const { loading, error, refetch } = useApi(() =>
        getProjects().then(data => { setProjects(data || []); return data; })
    );

    const openCreate = () => { setEditTarget(null); setModalOpen(true); };
    const openEdit = (p) => { setEditTarget(p); setModalOpen(true); };

    const handleSubmit = async (form) => {
        setSaving(true);
        try {
            if (editTarget) {
                const updated = await updateProject(editTarget.id, form);
                setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
                addNotification('Project updated successfully!');
            } else {
                const created = await createProject(form);
                setProjects(prev => [created, ...(prev || [])]);
                addNotification('Project created successfully!');
            }
            setModalOpen(false);
        } catch (e) { addNotification(e.message || 'Failed to save project.', 'error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async () => {
        await deleteProject(deleteTarget.id);
        setProjects(prev => prev.filter(p => p.id !== deleteTarget.id));
        addNotification('Project deleted.');
        setDeleteTarget(null);
    };

    if (loading && !projects) return (
        <div style={{ maxWidth: 1100 }}>
            <PageHeader title="Projects" subtitle="Loading..." action={<Button variant="primary" onClick={openCreate}>+ New Project</Button>} />
            <SkeletonLoader type="cards" count={3} />
        </div>
    );
    if (error && !projects) return <ErrorMessage message={error} onRetry={refetch} />;

    return (
        <div style={{ maxWidth: 1100 }}>
            <PageHeader
                title="Projects"
                subtitle={projects ? `${projects.length} project${projects.length !== 1 ? 's' : ''}` : ''}
                action={<Button variant="primary" onClick={openCreate}>+ New Project</Button>}
            />

            {projects?.length === 0 ? (
                <EmptyState
                    icon={<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0052CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" /></svg>}
                    title="No projects yet"
                    description="Create your first project to start organizing tasks."
                    action={<Button variant="primary" onClick={openCreate}>Create Project</Button>}
                />
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
                    {(projects || []).map(p => (
                        <ProjectCard key={p.id} project={p} onEdit={openEdit} onDelete={setDeleteTarget} />
                    ))}
                </div>
            )}

            <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialData={editTarget} loading={saving} />
            <ConfirmDialog
                isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete}
                title="Delete Project"
                message={`Delete "${deleteTarget?.name}"? This will permanently delete all tasks and comments in this project.`}
            />
        </div>
    );
}
