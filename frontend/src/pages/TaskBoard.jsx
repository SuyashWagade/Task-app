import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTasks, createTask, deleteTask } from '../services/taskService';
import { getProject } from '../services/projectService';
import { getProjects } from '../services/projectService';
import { useApp } from '../context/AppContext';
import TaskCard from '../components/task/TaskCard';
import TaskForm from '../components/task/TaskForm';
import FilterBar from '../components/task/FilterBar';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

export default function TaskBoard() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const { showNotification } = useApp();

    const [tasks, setTasks] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState({});
    const [sort, setSort] = useState('');
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [project, setProject] = useState(null);
    const [allProjects, setAllProjects] = useState([]);

    const pageSize = 9;

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [sortBy, sortDir] = sort ? sort.split('-') : ['', ''];
            const params = {
                ...(projectId ? { projectId } : {}),
                ...filters,
                ...(sortBy ? { sortBy, sortDir } : {}),
                page,
                pageSize,
            };
            // remove empty filters
            Object.keys(params).forEach(k => !params[k] && delete params[k]);
            const res = await getTasks(params);
            setTasks(res.items || []);
            setTotalCount(res.totalCount || 0);
            setTotalPages(res.totalPages || 1);
        } catch { /* handled by interceptor */ }
        finally { setLoading(false); }
    }, [projectId, filters, sort, page]);

    useEffect(() => { load(); }, [load]);

    useEffect(() => {
        if (projectId) {
            getProject(projectId).then(setProject).catch(() => { });
        }
        getProjects().then(setAllProjects).catch(() => { });
    }, [projectId]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPage(1);
    };

    const handleSortChange = (val) => { setSort(val); setPage(1); };

    const handleCreate = async (form) => {
        setSaving(true);
        try {
            const payload = { ...form, projectId: projectId ? parseInt(projectId) : form.projectId };
            const created = await createTask(payload);
            setTasks(prev => [created, ...prev]);
            setTotalCount(c => c + 1);
            setModalOpen(false);
            showNotification('Task created!');
        } catch { showNotification('Failed to create task.', 'error'); }
        finally { setSaving(false); }
    };

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                    <div className="flex items-center gap-2">
                        {projectId && (
                            <button onClick={() => navigate('/projects')}
                                className="text-gray-400 hover:text-gray-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                            </button>
                        )}
                        <h2 className="text-2xl font-bold text-gray-900">
                            {project ? project.name : 'All Tasks'}
                        </h2>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{totalCount} task{totalCount !== 1 ? 's' : ''} found</p>
                </div>
                <Button variant="primary" onClick={() => setModalOpen(true)}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Task
                </Button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 flex-wrap">
                <FilterBar filters={filters} onFilterChange={handleFilterChange} sort={sort} onSortChange={handleSortChange} />
                {(Object.values(filters).some(Boolean) || sort) && (
                    <button onClick={() => { setFilters({}); setSort(''); setPage(1); }}
                        className="text-xs text-blue-600 hover:underline ml-auto">Clear filters</button>
                )}
            </div>

            {/* Tasks Grid */}
            {loading ? <Loader /> : tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white rounded-xl border border-gray-200">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-700 font-semibold">No tasks found</p>
                        <p className="text-gray-400 text-sm">Try adjusting your filters or create a new task.</p>
                    </div>
                    <Button variant="primary" onClick={() => setModalOpen(true)}>Create Task</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {tasks.map(t => <TaskCard key={t.id} task={t} />)}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors">
                        ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => setPage(p)}
                            className={`w-8 h-8 text-sm rounded-lg transition-colors ${page === p ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-700'}`}>
                            {p}
                        </button>
                    ))}
                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors">
                        Next →
                    </button>
                </div>
            )}

            {/* Create Task Modal */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="New Task">
                <TaskForm onSubmit={handleCreate} loading={saving} projects={allProjects} defaultProjectId={projectId} />
            </Modal>
        </div>
    );
}
