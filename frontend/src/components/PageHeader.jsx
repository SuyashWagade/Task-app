export default function PageHeader({ title, subtitle, action }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 0 16px', borderBottom: '1px solid #DFE1E6', marginBottom: 24,
        }}>
            <div>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#172B4D' }}>{title}</h2>
                {subtitle && <p style={{ margin: '3px 0 0', fontSize: 13, color: '#5E6C84' }}>{subtitle}</p>}
            </div>
            {action && <div>{action}</div>}
        </div>
    );
}
