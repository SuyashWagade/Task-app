import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F5F7', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <Navbar />
                <main style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
