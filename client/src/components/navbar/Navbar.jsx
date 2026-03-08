import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/placement': 'Placement Statistics',
  '/events': 'Events',
  '/projects': 'Project Expo',
  '/materials': 'Study Materials',
  '/profile': 'My Profile',
  '/admin': 'Admin Dashboard',
  '/projects/add': 'Add New Project',
};

const Navbar = ({ onMenuToggle, sidebarOpen }) => {
  const { user } = useAuth();
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'College Connect';

  return (
    <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-6 sticky top-0 z-10 shadow-card">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-surface-100 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <h2 className="font-semibold text-slate-900 text-lg">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700">
          {user?.branch}
        </div>
        <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
          ) : (
            <span className="text-primary-700 font-semibold text-sm">
              {user?.name?.charAt(0)?.toUpperCase()}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
