export default function Loader({ fullScreen = false, text = 'Loading...' }) {
    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
                <Spinner />
                <p className="mt-3 text-sm text-gray-500">{text}</p>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Spinner />
            <p className="text-sm text-gray-400">{text}</p>
        </div>
    );
}

function Spinner() {
    return (
        <div className="w-9 h-9 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
    );
}
