import { useEffect, useState, useCallback } from 'react';
import { useApi } from '../hooks/useApi';
import { getProjects, createProject, updateProject, deleteProject } from '../services/projectService';
import { useApp } from '../context/AppContext';
import ProjectCard from '../components/project/ProjectCard';
import ProjectForm from '../components/project/ProjectForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

export default function ProjectList() {
    const { showNotification } = useApp();
    const [modalOpen, setModalOpen] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [projects, setProjects] = useState([]);

    const { loading, execute: fetchProjects } = useApi(useCallback(getProjects, []));
    const { loading: saving, execute: saveProject } = useApi(
        useCallback((data) => editTarget
            ? updateProject(editTarget.id, data)
            : createProject(data), [editTarget])
    );
    const { execute: removeProject } = useApi(useCallback(
        (id) => deleteProject(id), []
    ));

    const load = useCallback(async () => {
        const data = await fetchProjects();
        setProjects(data || []);
    }, [fetchProjects]);

    useEffect(() => { load(); }, [load]);

    const openCreate = () => { setEditTarget(null); setModalOpen(true); };
    const openEdit = (p) => { setEditTarget(p); setModalOpen(true); };

    const handleSubmit = async (form) => {
        try {
            if (editTarget) {
                const updated = await saveProject(form);
                setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
                showNotification('Project updated!');
            } else {
                const fn = () => createProject(form);
                const created = await fn();
                setProjects(prev => [created, ...prev]);
                showNotification('Project created!');
            }
            setModalOpen(false);
        } catch { showNotification('Failed to save project.', 'error'); }
    };

    const handleDelete = async () => {
        try {
            await removeProject(deleteTarget.id);
            setProjects(prev => prev.filter(p => p.id !== deleteTarget.id));
            showNotification('Project deleted.');
            setDeleteTarget(null);
        } catch { showNotification('Failed to delete project.', 'error'); }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                    <p className="text-sm text-gray-500 mt-0.5">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
                </div>
                <Button variant="primary" onClick={openCreate}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Project
                </Button>
            </div>

            {loading ? <Loader /> : projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-700 font-semibold">No projects yet</p>
                        <p className="text-gray-400 text-sm">Create your first project to get started.</p>
                    </div>
                    <Button variant="primary" onClick={openCreate}>Create Project</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {projects.map(p => (
                        <ProjectCard key={p.id} project={p}
                            onEdit={openEdit} onDelete={setDeleteTarget} />
                    ))}
                </div>
            )}

            {/* Create / Edit Modal */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}
                title={editTarget ? 'Edit Project' : 'New Project'}>
                <ProjectForm onSubmit={handleSubmit} initialData={editTarget} loading={saving} />
            </Modal>

            {/* Delete Confirm Modal */}
            <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Project" size="sm">
                <p className="text-sm text-gray-600">Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This will also delete all tasks and comments in this project.</p>
                <div className="flex justify-end gap-3 mt-6">
                    <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
                    <Button variant="danger" onClick={handleDelete}>Delete</Button>
                </div>
            </Modal>
        </div>
    );
}
