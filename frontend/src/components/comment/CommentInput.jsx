import { useState } from 'react';
import Button from '../common/Button';

export default function CommentInput({ onSubmit, loading }) {
    const [author, setAuthor] = useState('');
    const [body, setBody] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!author.trim() || !body.trim()) return;
        onSubmit({ author: author.trim(), body: body.trim() });
        setBody('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <input
                type="text" placeholder="Your name..." value={author}
                onChange={e => setAuthor(e.target.value)} required
                className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
            <div className="flex gap-2">
                <textarea
                    placeholder="Write a comment..." value={body}
                    onChange={e => setBody(e.target.value)} rows={2} required
                    className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                />
                <Button type="submit" variant="primary" size="sm" disabled={loading || !author.trim() || !body.trim()}>
                    {loading ? '...' : 'Post'}
                </Button>
            </div>
        </form>
    );
}
