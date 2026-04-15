export default function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: 48, gap: 12,
        }}>
            <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: '#FFEBE6', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DE350B" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            </div>
            <p style={{ color: '#172B4D', fontWeight: 600, fontSize: 15, margin: 0 }}>Failed to load</p>
            <p style={{ color: '#5E6C84', fontSize: 13, margin: 0, textAlign: 'center' }}>{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    style={{
                        marginTop: 4, padding: '7px 16px', borderRadius: 4,
                        background: '#0052CC', color: '#fff', border: 'none',
                        cursor: 'pointer', fontSize: 13, fontWeight: 600,
                    }}
                >
                    Retry
                </button>
            )}
        </div>
    );
}
