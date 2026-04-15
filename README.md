# Project Task Board

A full-stack project task management application inspired by Jira. Built with **React + Vite + Tailwind CSS** on the frontend and **ASP.NET Core + EF Core + PostgreSQL** on the backend.

---

## 🏗️ Project Structure

```
Task-app/
├── frontend/    ← React + Vite + Tailwind CSS
└── backend/     ← ASP.NET Core Web API + EF Core
```

---

## 🚀 Getting Started

### 1. Backend Setup

**Prerequisites:** .NET 10 SDK, PostgreSQL running locally

**Configure the database connection** in `backend/appsettings.json`:
```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=taskboard;Username=YOUR_USER;Password=YOUR_PASSWORD"
}
```

> Or create a `backend/appsettings.Development.json` to override without touching the base file.

**Run migrations and start the API:**
```bash
cd backend
export PATH="$PATH:$HOME/.dotnet/tools"   # if dotnet-ef is not on PATH
dotnet ef database update                  # runs migrations + seeds data
dotnet run                                 # API starts on http://localhost:5000
```

### 2. Frontend Setup

**Configure the API URL** in `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

**Install and run:**
```bash
cd frontend
npm install
npm run dev     # opens http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/projects` | List all projects |
| POST   | `/api/projects` | Create a project |
| PUT    | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project (cascade) |
| GET    | `/api/tasks?projectId=&status=&priority=&sortBy=&sortDir=&page=&pageSize=` | List tasks (filtered/sorted/paged) |
| POST   | `/api/tasks` | Create a task |
| PUT    | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET    | `/api/tasks/:taskId/comments` | Get comments for a task |
| POST   | `/api/tasks/:taskId/comments` | Add a comment |
| DELETE | `/api/comments/:id` | Delete a comment |
| GET    | `/api/dashboard/summary` | Dashboard stats |

---

## 🎨 Frontend Structure

```
src/
├── components/
│   ├── common/      Button, Card, Input, Modal, Loader
│   ├── layout/      Sidebar, Navbar, Layout
│   ├── task/        TaskCard, TaskForm, PriorityBadge, StatusBadge, FilterBar
│   ├── project/     ProjectCard, ProjectForm
│   └── comment/     CommentItem, CommentList, CommentInput
├── pages/           Dashboard, ProjectList, TaskBoard, TaskDetail
├── hooks/           useApi.js
├── services/        api.js, projectService.js, taskService.js, commentService.js, dashboardService.js
└── context/         AppContext.jsx
```
