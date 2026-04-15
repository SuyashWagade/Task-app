const CONFIG = {
    Critical: { background: '#FFEBE6', color: '#BF2600', dot: '#DE350B' },
    High: { background: '#FFF0B3', color: '#974F0C', dot: '#FF991F' },
    Medium: { background: '#DEEBFF', color: '#0747A6', dot: '#0052CC' },
    Low: { background: '#E3FCEF', color: '#006644', dot: '#00875A' },
};

export default function PriorityBadge({ priority }) {
    const cfg = CONFIG[priority] || CONFIG.Medium;
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '2px 8px', borderRadius: 12,
            background: cfg.background, color: cfg.color,
            fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot }} />
            {priority}
        </span>
    );
}
