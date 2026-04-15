import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTask, updateTask, deleteTask } from '../services/taskService';
import { getComments, createComment, deleteComment } from '../services/commentService';
import { useApi } from '../hooks/useApi';
import { useAppContext } from '../context/AppContext';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import Button from '../components/Button';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';

const CARD = { background: '#fff', borderRadius: 4, border: '1px solid #DFE1E6', boxShadow: '0 1px 3px rgba(9,30,66,0.1)', padding: 24 };
const INPUT_STYLE = { padding: '7px 10px', border: '1px solid #DFE1E6', borderRadius: 4, fontSize: 14, width: '100%', boxSizing: 'border-box', fontFamily: 'inherit', outline: 'none' };
const LABEL = { fontSize: 11, fontWeight: 700, color: '#5E6C84', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.04em' };

function formatDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function InfoRow({ label, children }) {
    return (
        <div style={{ padding: '10px 0', borderBottom: '1px solid #F4F5F7' }}>
            <span style={LABEL}>{label}</span>
            <div style={{ fontSize: 13, color: '#172B4D', marginTop: 3 }}>{children}</div>
        </div>
    );
}

function EditTaskModal({ isOpen, onClose, onSubmit, task, loading }) {
    const [form, setForm] = useState({ title: task?.title || '', description: task?.description || '', status: task?.status || 'Todo', priority: task?.priority || 'Medium', dueDate: task?.dueDate?.split('T')[0] || '' });
    if (!isOpen) return null;

    const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(9,30,66,0.54)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{ background: '#fff', borderRadius: 6, padding: 28, width: 520, maxWidth: '92vw', boxShadow: '0 8px 32px rgba(9,30,66,0.25)' }}>
                <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: '#172B4D' }}>Edit Task</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                    <div><label style={LABEL}>Title *</label><input required style={INPUT_STYLE} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
                    <div><label style={LABEL}>Description</label><textarea rows={3} style={{ ...INPUT_STYLE, resize: 'vertical' }} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                        <div><label style={LABEL}>Status</label>
                            <select style={INPUT_STYLE} value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                                {['Todo', 'InProgress', 'InReview', 'Done'].map(s => <option key={s} value={s}>{s === 'InProgress' ? 'In Progress' : s === 'InReview' ? 'In Review' : s}</option>)}
                            </select>
                        </div>
                        <div><label style={LABEL}>Priority</label>
                            <select style={INPUT_STYLE} value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}>
                                {['Low', 'Medium', 'High', 'Critical'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                        <div><label style={LABEL}>Due Date</label><input type="date" style={INPUT_STYLE} value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))} /></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                        <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
                        <Button type="submit" variant="primary" loading={loading}>Save Changes</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function CommentItem({ comment, onDelete }) {
    const [confirmOpen, setConfirmOpen] = useState(false);
    return (
        <div style={{ padding: '14px 0', borderBottom: '1px solid #F4F5F7', display: 'flex', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#0052CC', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                {(comment.author || 'A')[0].toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#172B4D' }}>{comment.author || 'Anonymous'}</span>
                    <span style={{ fontSize: 11, color: '#B3BAC5' }}>{formatDate(comment.createdAt)}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: '#172B4D', lineHeight: 1.6 }}>{comment.body || comment.content}</p>
            </div>
            <button onClick={() => setConfirmOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#B3BAC5', padding: 4, flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
            <ConfirmDialog isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={() => onDelete(comment.id)} title="Delete Comment" message="Delete this comment? This cannot be undone." />
        </div>
    );
}

export default function TaskDetail() {
    const { taskId } = useParams();
    const navigate = useNavigate();
    const { addNotification } = useAppContext();

    const [task, setTask] = useState(null);
    const [comments, setComments] = useState(null);
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [commentForm, setCommentForm] = useState({ author: '', body: '' });
    const [addingComment, setAddingComment] = useState(false);

    const { loading: taskLoading, error: taskError, refetch: refetchTask } = useApi(
        useCallback(() => getTask(taskId).then(t => { setTask(t); return t; }), [taskId]), [taskId]
    );
    const { loading: commentsLoading } = useApi(
        useCallback(() => getComments(taskId).then(c => { setComments(c || []); return c; }), [taskId]), [taskId]
    );

    const handleUpdate = async (form) => {
        setSaving(true);
        try {
            const updated = await updateTask(taskId, form);
            setTask(updated);
            setEditOpen(false);
            addNotification('Task updated!');
        } catch (e) { addNotification(e.message || 'Failed to update.', 'error'); }
        finally { setSaving(false); }
    };

    const handleDeleteTask = async () => {
        await deleteTask(taskId);
        addNotification('Task deleted.');
        navigate(-1);
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentForm.body.trim()) return;
        setAddingComment(true);
        try {
            const c = await createComment(taskId, commentForm);
            setComments(prev => [c, ...(prev || [])]);
            setCommentForm({ author: '', body: '' });
            addNotification('Comment added!');
        } catch (err) { addNotification(err.message || 'Failed to add comment.', 'error'); }
        finally { setAddingComment(false); }
    };

    const handleDeleteComment = async (id) => {
        await deleteComment(id);
        setComments(prev => prev.filter(c => c.id !== id));
        addNotification('Comment deleted.');
    };

    if (taskLoading && !task) return <Spinner />;
    if (taskError && !task) return <ErrorMessage message={taskError} onRetry={refetchTask} />;
    if (!task) return null;

    const overdue = task.isOverdue || (task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done');

    return (
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
            {/* Back */}
            <button onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: '#5E6C84', padding: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
                {/* Main */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* Task Card */}
                    <div style={CARD}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                                    <StatusBadge status={task.status} />
                                    <PriorityBadge priority={task.priority} />
                                    {overdue && <span style={{ fontSize: 11, background: '#FFEBE6', color: '#DE350B', padding: '2px 8px', borderRadius: 12, fontWeight: 700 }}>Overdue</span>}
                                </div>
                                <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#172B4D', lineHeight: 1.3 }}>{task.title}</h1>
                                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#0052CC', fontWeight: 600 }}>{task.projectName}</p>
                            </div>
                            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                                <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>Edit</Button>
                                <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>Delete</Button>
                            </div>
                        </div>
                        <div>
                            <label style={LABEL}>Description</label>
                            <p style={{ margin: 0, fontSize: 14, color: task.description ? '#172B4D' : '#B3BAC5', lineHeight: 1.7, fontStyle: task.description ? 'normal' : 'italic' }}>
                                {task.description || 'No description provided.'}
                            </p>
                        </div>
                    </div>

                    {/* Comments */}
                    <div style={CARD}>
                        <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: '#172B4D' }}>
                            Comments <span style={{ color: '#5E6C84', fontWeight: 400, fontSize: 13 }}>({comments?.length ?? 0})</span>
                        </h3>

                        {/* Add comment form */}
                        <form onSubmit={handleAddComment} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20, background: '#F4F5F7', borderRadius: 4, padding: 14 }}>
                            <input style={INPUT_STYLE} placeholder="Your name" value={commentForm.author} onChange={e => setCommentForm(p => ({ ...p, author: e.target.value }))} />
                            <textarea rows={3} required style={{ ...INPUT_STYLE, resize: 'vertical' }} placeholder="Write a comment..." value={commentForm.body} onChange={e => setCommentForm(p => ({ ...p, body: e.target.value }))} />
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Button type="submit" variant="primary" size="sm" loading={addingComment}>Add Comment</Button>
                            </div>
                        </form>

                        {/* Comments list */}
                        {commentsLoading && !comments ? <Spinner size={24} /> : (
                            <div>
                                {!comments?.length && <p style={{ fontSize: 13, color: '#5E6C84', margin: 0 }}>No comments yet. Be the first!</p>}
                                {comments?.map(c => <CommentItem key={c.id} comment={c} onDelete={handleDeleteComment} />)}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div style={CARD}>
                    <h3 style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700, color: '#172B4D' }}>Task Details</h3>
                    <InfoRow label="Status"><StatusBadge status={task.status} /></InfoRow>
                    <InfoRow label="Priority"><PriorityBadge priority={task.priority} /></InfoRow>
                    <InfoRow label="Due Date">
                        <span style={{ color: overdue ? '#DE350B' : '#172B4D', fontWeight: overdue ? 600 : 400 }}>{formatDate(task.dueDate)}</span>
                    </InfoRow>
                    <InfoRow label="Project">{task.projectName || '—'}</InfoRow>
                    <InfoRow label="Created">{formatDate(task.createdAt)}</InfoRow>
                    <InfoRow label="Updated">{formatDate(task.updatedAt)}</InfoRow>
                </div>
            </div>

            <EditTaskModal isOpen={editOpen} onClose={() => setEditOpen(false)} onSubmit={handleUpdate} task={task} loading={saving} />
            <ConfirmDialog isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} onConfirm={handleDeleteTask}
                title="Delete Task" message={`Delete "${task.title}"? This cannot be undone.`} />
        </div>
    );
}
