import CommentItem from './CommentItem';
import Loader from '../common/Loader';

export default function CommentList({ comments, loading, onDelete }) {
    if (loading) return <Loader text="Loading comments..." />;
    if (!comments || comments.length === 0) {
        return <p className="text-sm text-gray-400 text-center py-6">No comments yet. Be the first to comment!</p>;
    }
    return (
        <div className="space-y-4">
            {comments.map(c => (
                <CommentItem key={c.id} comment={c} onDelete={onDelete} />
            ))}
        </div>
    );
}
