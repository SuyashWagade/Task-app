export default function FilterBar({ filters, onFilterChange, onSortChange, sort }) {
    const statusOptions = ['', 'Todo', 'InProgress', 'InReview', 'Done'];
    const priorityOptions = ['', 'Low', 'Medium', 'High', 'Critical'];
    const sortOptions = [
        { value: '', label: 'Default' },
        { value: 'createdAt-desc', label: 'Newest First' },
        { value: 'createdAt-asc', label: 'Oldest First' },
        { value: 'dueDate-asc', label: 'Due Date (Asc)' },
        { value: 'dueDate-desc', label: 'Due Date (Desc)' },
        { value: 'priority-desc', label: 'Priority (High→Low)' },
        { value: 'priority-asc', label: 'Priority (Low→High)' },
    ];

    const selectClass = 'text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all';

    return (
        <div className="flex items-center gap-3 flex-wrap">
            <select className={selectClass} value={filters.status || ''}
                onChange={e => onFilterChange('status', e.target.value)}>
                <option value="">All Statuses</option>
                {statusOptions.slice(1).map(s => (
                    <option key={s} value={s}>{s === 'InProgress' ? 'In Progress' : s === 'InReview' ? 'In Review' : s}</option>
                ))}
            </select>
            <select className={selectClass} value={filters.priority || ''}
                onChange={e => onFilterChange('priority', e.target.value)}>
                <option value="">All Priorities</option>
                {priorityOptions.slice(1).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className={selectClass} value={sort || ''}
                onChange={e => onSortChange(e.target.value)}>
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
        </div>
    );
}
