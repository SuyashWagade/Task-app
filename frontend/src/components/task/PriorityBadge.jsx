const PRIORITY_CONFIG = {
    Low: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    Medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500' },
    High: { bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500' },
    Critical: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
};

export default function PriorityBadge({ priority }) {
    const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Medium;
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {priority}
        </span>
    );
}
