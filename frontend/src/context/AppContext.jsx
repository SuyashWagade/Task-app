import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [notifications, setNotifications] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);

    const addNotification = useCallback((message, type = 'success') => {
        const id = Date.now();
        setNotifications(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    }, []);

    // backward-compat alias
    const showNotification = addNotification;

    return (
        <AppContext.Provider value={{ notifications, selectedProject, setSelectedProject, addNotification, showNotification }}>
            {children}
            {/* Toast notifications */}
            <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {notifications.map(n => (
                    <div key={n.id} style={{
                        padding: '10px 18px',
                        borderRadius: 6,
                        background: n.type === 'error' ? '#DE350B' : '#00875A',
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 500,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        animation: 'slideIn 0.2s ease',
                    }}>
                        {n.message}
                    </div>
                ))}
            </div>
        </AppContext.Provider>
    );
}

export const useAppContext = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useAppContext must be used within AppProvider');
    return ctx;
};

// backward-compat alias
export const useApp = useAppContext;
