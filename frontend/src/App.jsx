import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import ProjectList from './pages/ProjectList';
import TaskBoard from './pages/TaskBoard';
import TaskDetail from './pages/TaskDetail';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ProjectList />} />
            <Route path="projects/:projectId" element={<Navigate to="projects/:projectId/tasks" replace />} />
            <Route path="projects/:projectId/tasks" element={<TaskBoard />} />
            <Route path="tasks" element={<TaskBoard />} />
            <Route path="tasks/:taskId" element={<TaskDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
