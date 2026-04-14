import { useNavigate } from 'react-router-dom';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';

function formatDate(dateStr) {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function TaskCard({ task }) {
    const navigate = useNavigate();
    const isOverdue = task.isOverdue;

    return (
        <div
            onClick={() => navigate(`/tasks/${task.id}`)}
            className={`bg-white rounded-xl border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer p-4 flex flex-col gap-3
        ${isOverdue ? 'border-red-300 ring-1 ring-red-200' : 'border-gray-200'}`}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">{task.title}</h3>
                {isOverdue && (
                    <span className="flex-shrink-0 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">Overdue</span>
                )}
            </div>

            {/* Description */}
            {task.description && (
                <p className="text-xs text-gray-500 line-clamp-2">{task.description}</p>
            )}

            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge status={task.status} />
                <PriorityBadge priority={task.priority} />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                <span className="text-xs text-gray-400">{task.projectName}</span>
                <div className="flex items-center gap-3">
                    {task.commentCount > 0 && (
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                            </svg>
                            {task.commentCount}
                        </span>
                    )}
                    {task.dueDate && (
                        <span className={`text-xs font-medium ${isOverdue ? 'text-red-500' : 'text-gray-400'}`}>
                            {formatDate(task.dueDate)}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
