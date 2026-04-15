import { useState } from 'react';

const C = {
    primary: '#0052CC',
    primaryHover: '#0747A6',
    danger: '#DE350B',
    dangerHover: '#BF2600',
    text: '#172B4D',
    border: '#DFE1E6',
    muted: '#5E6C84',
};

export default function Button({
    children, onClick, type = 'button', variant = 'primary',
    size = 'md', disabled = false, loading = false, style: extraStyle = {},
}) {
    const [hovered, setHovered] = useState(false);

    const base = {
        display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600,
        borderRadius: 4, border: '2px solid transparent', cursor: disabled || loading ? 'not-allowed' : 'pointer',
        transition: 'background 0.15s, border-color 0.15s, color 0.15s',
        opacity: disabled || loading ? 0.6 : 1,
        fontFamily: 'inherit', lineHeight: 1,
        ...extraStyle,
    };

    const sizes = {
        sm: { padding: '5px 10px', fontSize: 12 },
        md: { padding: '8px 14px', fontSize: 14 },
        lg: { padding: '11px 18px', fontSize: 15 },
    };

    const variants = {
        primary: {
            background: hovered ? C.primaryHover : C.primary,
            color: '#fff',
            borderColor: hovered ? C.primaryHover : C.primary,
        },
        secondary: {
            background: hovered ? '#F4F5F7' : '#fff',
            color: C.primary,
            borderColor: C.primary,
        },
        danger: {
            background: hovered ? C.dangerHover : '#fff',
            color: hovered ? '#fff' : C.danger,
            borderColor: C.danger,
        },
        ghost: {
            background: hovered ? '#F4F5F7' : 'transparent',
            color: C.muted,
            borderColor: 'transparent',
        },
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ ...base, ...sizes[size] || sizes.md, ...variants[variant] || variants.primary }}
        >
            {loading && (
                <span style={{
                    width: 12, height: 12, border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#fff', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite', display: 'inline-block',
                }} />
            )}
            {children}
        </button>
    );
}
