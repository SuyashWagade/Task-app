export default function Input({ label, id, type = 'text', value, onChange, placeholder, required = false, error, rows, options, className = '' }) {
    const base = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all';

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}{required && <span className="text-red-500 ml-0.5">*</span>}
                </label>
            )}
            {type === 'textarea' ? (
                <textarea id={id} value={value} onChange={onChange} placeholder={placeholder}
                    rows={rows || 3} required={required}
                    className={`${base} resize-none`} />
            ) : type === 'select' ? (
                <select id={id} value={value} onChange={onChange} required={required}
                    className={base}>
                    {options?.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            ) : (
                <input id={id} type={type} value={value} onChange={onChange}
                    placeholder={placeholder} required={required} className={base} />
            )}
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}
