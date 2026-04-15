export default function EmptyState({ icon, title, description, action }) {
    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: '64px 24px', gap: 12,
            background: '#fff', borderRadius: 4, border: '1px solid #DFE1E6',
        }}>
            {icon && (
                <div style={{
                    width: 56, height: 56, borderRadius: 12,
                    background: '#DEEBFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 4,
                }}>
                    {icon}
                </div>
            )}
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#172B4D' }}>{title}</p>
            {description && <p style={{ margin: 0, fontSize: 13, color: '#5E6C84', textAlign: 'center' }}>{description}</p>}
            {action && <div style={{ marginTop: 8 }}>{action}</div>}
        </div>
    );
}
