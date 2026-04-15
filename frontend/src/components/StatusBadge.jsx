const CONFIG = {
    Todo: { background: '#F4F5F7', color: '#5E6C84', label: 'To Do' },
    InProgress: { background: '#DEEBFF', color: '#0052CC', label: 'In Progress' },
    InReview: { background: '#EAE6FF', color: '#403294', label: 'In Review' },
    Done: { background: '#E3FCEF', color: '#006644', label: 'Done' },
};

export default function StatusBadge({ status }) {
    const cfg = CONFIG[status] || CONFIG.Todo;
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center',
            padding: '2px 8px', borderRadius: 3,
            background: cfg.background, color: cfg.color,
            fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
            textTransform: 'uppercase', letterSpacing: '0.03em',
        }}>
            {cfg.label}
        </span>
    );
}
