/**
 * SkeletonLoader — animated placeholder for content loading states
 * Usage: <SkeletonLoader type="cards" count={3} />
 */
export default function SkeletonLoader({ type = 'card', count = 3 }) {
    const pulse = { animation: 'shimmer 1.5s infinite', background: 'linear-gradient(90deg, #f0f2f5 25%, #e2e5e9 50%, #f0f2f5 75%)', backgroundSize: '400% 100%', borderRadius: 4 };

    if (type === 'cards') {
        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} style={{ background: '#fff', borderRadius: 4, border: '1px solid #DFE1E6', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ ...pulse, height: 20, width: '70%' }} />
                        <div style={{ ...pulse, height: 14, width: '90%' }} />
                        <div style={{ ...pulse, height: 14, width: '60%' }} />
                        <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                            <div style={{ ...pulse, height: 22, width: 60, borderRadius: 12 }} />
                            <div style={{ ...pulse, height: 22, width: 60, borderRadius: 12 }} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (type === 'rows') {
        return (
            <div style={{ background: '#fff', border: '1px solid #DFE1E6', borderRadius: 4, overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ padding: '10px 16px', borderBottom: '2px solid #F4F5F7', display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 0 }}>
                    {['60%', '80px', '80px', '90px'].map((w, i) => (
                        <div key={i} style={{ ...pulse, height: 12, width: w }} />
                    ))}
                </div>
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} style={{ padding: '14px 16px', borderBottom: i < count - 1 ? '1px solid #F4F5F7' : 'none', display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: 0, alignItems: 'center' }}>
                        <div>
                            <div style={{ ...pulse, height: 14, width: '55%', marginBottom: 6 }} />
                            <div style={{ ...pulse, height: 11, width: '30%' }} />
                        </div>
                        <div style={{ ...pulse, height: 20, width: 70, borderRadius: 3 }} />
                        <div style={{ ...pulse, height: 20, width: 65, borderRadius: 12 }} />
                        <div style={{ ...pulse, height: 13, width: 80 }} />
                    </div>
                ))}
            </div>
        );
    }

    if (type === 'stat-cards') {
        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} style={{ background: '#fff', borderRadius: 4, border: '1px solid #DFE1E6', padding: 20, display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ ...pulse, width: 44, height: 44, borderRadius: 8, flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                            <div style={{ ...pulse, height: 28, width: '40%', marginBottom: 8 }} />
                            <div style={{ ...pulse, height: 13, width: '75%' }} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // Default: single block
    return <div style={{ ...pulse, height: 120, width: '100%', borderRadius: 4 }} />;
}
