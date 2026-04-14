import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTask, updateTask, deleteTask } from '../services/taskService';
import { getComments, createComment, deleteComment } from '../services/commentService';
import { useApp } from '../context/AppContext';
import PriorityBadge from '../components/task/PriorityBadge';
import StatusBadge from '../components/task/StatusBadge';
import TaskForm from '../components/task/TaskForm';
import CommentList from '../components/comment/CommentList';
import CommentInput from '../components/comment/CommentInput';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

function InfoRow({ label, children }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
            <div className="text-sm text-gray-800">{children}</div>
        </div>
    );
}

function formatDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function TaskDetail() {
    const { taskId } = useParams();
    const navigate = useNavigate();
    const { showNotification } = useApp();

    const [task, setTask] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [commentsLoading, setCommentsLoading] = useState(true);
    const [editOpen, setEditOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [addingComment, setAddingComment] = useState(false);

    const loadTask = useCallback(async () => {
        try {
            const t = await getTask(taskId);
            setTask(t);
        } catch { navigate('/projects'); }
        finally { setLoading(false); }
    }, [taskId, navigate]);

    const loadComments = useCallback(async () => {
        setCommentsLoading(true);
        try {
            const c = await getComments(taskId);
            setComments(c || []);
        } finally { setCommentsLoading(false); }
    }, [taskId]);

    useEffect(() => { loadTask(); loadComments(); }, [loadTask, loadComments]);

    const handleUpdate = async (form) => {
        setSaving(true);
        try {
            const updated = await updateTask(taskId, form);
            setTask(updated);
            setEditOpen(false);
            showNotification('Task updated!');
        } catch { showNotification('Failed to update task.', 'error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async () => {
        try {
            await deleteTask(taskId);
            showNotification('Task deleted.');
            navigate(-1);
        } catch { showNotification('Failed to delete task.', 'error'); }
    };

    const handleAddComment = async (data) => {
        setAddingComment(true);
        try {
            const c = await createComment(taskId, data);
            setComments(prev => [c, ...prev]);
            showNotification('Comment added!');
        } catch { showNotification('Failed to add comment.', 'error'); }
        finally { setAddingComment(false); }
    };

    const handleDeleteComment = async (id) => {
        try {
            await deleteComment(id);
            setComments(prev => prev.filter(c => c.id !== id));
            showNotification('Comment deleted.');
        } catch { showNotification('Failed to delete comment.', 'error'); }
    };

    if (loading) return <Loader />;
    if (!task) return null;

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Back Button */}
            <button onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Task Details */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4">
                            <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <StatusBadge status={task.status} />
                                    <PriorityBadge priority={task.priority} />
                                    {task.isOverdue && (
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">Overdue</span>
                                    )}
                                </div>
                                <h1 className="text-xl font-bold text-gray-900">{task.title}</h1>
                                <p className="text-sm text-blue-600 font-medium">{task.projectName}</p>
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                                <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>Edit</Button>
                                <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>Delete</Button>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Description</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {task.description || <span className="italic text-gray-400">No description provided.</span>}
                            </p>
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
                        <h3 className="text-base font-semibold text-gray-800">
                            Comments <span className="text-gray-400 font-normal text-sm">({comments.length})</span>
                        </h3>
                        <CommentInput onSubmit={handleAddComment} loading={addingComment} />
                        <div className="border-t border-gray-100 pt-4">
                            <CommentList comments={comments} loading={commentsLoading} onDelete={handleDeleteComment} />
                        </div>
                    </div>
                </div>

                {/* Right: Metadata */}
                <div className="space-y-4">
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
                        <h3 className="text-sm font-semibold text-gray-700 border-b border-gray-100 pb-2">Task Details</h3>
                        <InfoRow label="Status"><StatusBadge status={task.status} /></InfoRow>
                        <InfoRow label="Priority"><PriorityBadge priority={task.priority} /></InfoRow>
                        <InfoRow label="Due Date">
                            <span className={task.isOverdue ? 'text-red-500 font-medium' : ''}>
                                {formatDate(task.dueDate)}
                            </span>
                        </InfoRow>
                        <InfoRow label="Project">{task.projectName}</InfoRow>
                        <InfoRow label="Created">{formatDate(task.createdAt)}</InfoRow>
                        <InfoRow label="Updated">{formatDate(task.updatedAt)}</InfoRow>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit Task" size="lg">
                <TaskForm onSubmit={handleUpdate} initialData={task} loading={saving} />
            </Modal>

            {/* Delete Confirm Modal */}
            <Modal isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete Task" size="sm">
                <p className="text-sm text-gray-600">Delete <strong>"{task.title}"</strong>? This action cannot be undone.</p>
                <div className="flex justify-end gap-3 mt-6">
                    <Button variant="secondary" onClick={() => setDeleteOpen(false)}>Cancel</Button>
                    <Button variant="danger" onClick={handleDelete}>Delete</Button>
                </div>
            </Modal>
        </div>
    );
}
