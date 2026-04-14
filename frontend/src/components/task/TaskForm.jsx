import { useState, useEffect } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';

const PRIORITIES = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
    { value: 'Critical', label: 'Critical' },
];

const STATUSES = [
    { value: 'Todo', label: 'To Do' },
    { value: 'InProgress', label: 'In Progress' },
    { value: 'InReview', label: 'In Review' },
    { value: 'Done', label: 'Done' },
];

const DEFAULT_FORM = { title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '' };

export default function TaskForm({ onSubmit, initialData, loading, projects = [], defaultProjectId }) {
    const [form, setForm] = useState(DEFAULT_FORM);

    useEffect(() => {
        if (initialData) {
            setForm({
                title: initialData.title || '',
                description: initialData.description || '',
                priority: initialData.priority || 'Medium',
                status: initialData.status || 'Todo',
                dueDate: initialData.dueDate ? initialData.dueDate.slice(0, 10) : '',
            });
        } else {
            setForm(DEFAULT_FORM);
        }
    }, [initialData]);

    const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...form,
            dueDate: form.dueDate || null,
        };
        if (!initialData && defaultProjectId) payload.projectId = parseInt(defaultProjectId);
        onSubmit(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {!initialData && projects.length > 0 && (
                <Input label="Project" id="projectId" type="select" value={form.projectId || defaultProjectId || ''}
                    onChange={set('projectId')} required
                    options={projects.map(p => ({ value: p.id, label: p.name }))} />
            )}
            <Input label="Title" id="title" value={form.title} onChange={set('title')}
                placeholder="Task title..." required />
            <Input label="Description" id="description" type="textarea" value={form.description}
                onChange={set('description')} placeholder="Optional description..." rows={3} />
            <div className="grid grid-cols-2 gap-4">
                <Input label="Priority" id="priority" type="select" value={form.priority}
                    onChange={set('priority')} options={PRIORITIES} />
                <Input label="Status" id="status" type="select" value={form.status}
                    onChange={set('status')} options={STATUSES} />
            </div>
            <Input label="Due Date" id="dueDate" type="date" value={form.dueDate} onChange={set('dueDate')} />
            <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Saving...' : initialData ? 'Update Task' : 'Create Task'}
                </Button>
            </div>
        </form>
    );
}
