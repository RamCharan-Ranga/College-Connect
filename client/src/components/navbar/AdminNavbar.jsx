import { Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';

const adminPageTitles = {
  '/admin/dashboard': 'Admin Overview',
  '/admin/users': 'User Management',
  '/admin/placements': 'Placement Controls',
  '/admin/events': 'Event Master',
  '/admin/projects': 'Project Verification',
  '/admin/materials': 'Study Materials Admin',
};

const AdminNavbar = ({ onMenuToggle, sidebarOpen }) => {
  const location = useLocation();
  const title = adminPageTitles[location.pathname] || 'Admin Portal';

  return (
    <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-surface-100 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div>
          <h2 className="font-semibold text-slate-900 text-lg flex items-center gap-2">
            {title}
            <span className="badge-danger uppercase text-[10px] tracking-wider font-bold">Admin Privileges</span>
          </h2>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
