const STATUS_CONFIG = {
    Todo: { bg: 'bg-gray-100', text: 'text-gray-600', label: 'To Do' },
    InProgress: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'In Progress' },
    InReview: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'In Review' },
    Done: { bg: 'bg-green-100', text: 'text-green-700', label: 'Done' },
};

export default function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Todo;
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
            {cfg.label}
        </span>
    );
}
