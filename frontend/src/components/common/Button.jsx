export default function Button({ children, onClick, type = 'button', variant = 'primary', size = 'md', disabled = false, className = '' }) {
    const base = 'inline-flex items-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-base' };
    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-sm',
        secondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 focus:ring-blue-500 shadow-sm',
        danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500 shadow-sm',
        ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-400',
    };
    return (
        <button type={type} onClick={onClick} disabled={disabled}
            className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
}
