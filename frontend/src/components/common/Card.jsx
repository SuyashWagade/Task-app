export default function Card({ children, className = '', hover = false }) {
    return (
        <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${hover ? 'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer' : ''} ${className}`}>
            {children}
        </div>
    );
}
