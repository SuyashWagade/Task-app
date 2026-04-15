import { useState } from 'react';
import Button from './Button';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title = 'Confirm', message, confirmLabel = 'Delete' }) {
    const [loading, setLoading] = useState(false);
    if (!isOpen) return null;

    const handleConfirm = async () => {
        setLoading(true);
        try { await onConfirm(); } finally { setLoading(false); }
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(9,30,66,0.54)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
            onClick={e => e.target === e.currentTarget && onClose()}
        >
            <div style={{
                background: '#fff', borderRadius: 6, padding: '24px 28px',
                width: 400, maxWidth: '90vw', boxShadow: '0 8px 32px rgba(9,30,66,0.25)',
            }}>
                <h3 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 700, color: '#172B4D' }}>{title}</h3>
                <p style={{ margin: '0 0 24px', fontSize: 14, color: '#5E6C84', lineHeight: 1.6 }}>{message}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                    <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
                    <Button variant="danger" onClick={handleConfirm} loading={loading}>{confirmLabel}</Button>
                </div>
            </div>
        </div>
    );
}
