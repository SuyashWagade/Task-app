export default function Spinner({ size = 36, color = '#0052CC' }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <span style={{
                width: size, height: size,
                border: `3px solid rgba(0,82,204,0.2)`,
                borderTopColor: color,
                borderRadius: '50%',
                animation: 'spin 0.7s linear infinite',
                display: 'inline-block',
            }} />
        </div>
    );
}
