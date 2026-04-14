import { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

export default function ProjectForm({ onSubmit, initialData, loading }) {
    const [form, setForm] = useState({ name: '', description: '' });

    useEffect(() => {
        setForm({ name: initialData?.name || '', description: initialData?.description || '' });
    }, [initialData]);

    const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

    const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Project Name" id="name" value={form.name} onChange={set('name')}
                placeholder="Enter project name..." required />
            <Input label="Description" id="description" type="textarea" value={form.description}
                onChange={set('description')} placeholder="Optional description..." rows={3} />
            <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Saving...' : initialData ? 'Update Project' : 'Create Project'}
                </Button>
            </div>
        </form>
    );
}
