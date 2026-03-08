import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';

// Core Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Feature Pages
import DashboardPage from './pages/dashboard/DashboardPage';
import PlacementsPage from './pages/placements/PlacementsPage';
import EventsPage from './pages/events/EventsPage';
import ProjectsPage from './pages/projects/ProjectsPage';
import StudyMaterialsPage from './pages/materials/StudyMaterialsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminPlacements from './pages/admin/AdminPlacements';
import AdminEvents from './pages/admin/AdminEvents';
import AdminProjects from './pages/admin/AdminProjects';
import AdminMaterials from './pages/admin/AdminMaterials';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Student Protected Routes */}
      <Route path="/" element={<DashboardLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="placements" element={<PlacementsPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="materials" element={<StudyMaterialsPage />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="placements" element={<AdminPlacements />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="materials" element={<AdminMaterials />} />
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
