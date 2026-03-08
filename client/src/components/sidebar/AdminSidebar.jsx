import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Users, TrendingUp, Calendar, FolderGit2,
  BookOpen, LogOut, ArrowLeft, X
} from 'lucide-react';

const adminNavItems = [
  { label: 'Overview', icon: LayoutDashboard, to: '/admin/dashboard' },
  { label: 'Manage Users', icon: Users, to: '/admin/users' },
  { label: 'Placements', icon: TrendingUp, to: '/admin/placements' },
  { label: 'Events', icon: Calendar, to: '/admin/events' },
  { label: 'Projects', icon: FolderGit2, to: '/admin/projects' },
  { label: 'Study Materials', icon: BookOpen, to: '/admin/materials' },
];

const AdminSidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!open) return null;

  return (
    <>
      {/* Mobile overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-20 lg:hidden"
        onClick={onClose}
      />

      <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-slate-300 z-30 flex flex-col shadow-lg border-r border-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-3 text-white">
            <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <span className="font-bold text-sm">CC</span>
            </div>
            <div>
              <p className="font-bold text-sm leading-tight tracking-wide">Admin Portal</p>
              <p className="text-xs text-slate-400">College Connect</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white lg:hidden">
            <X size={18} />
          </button>
        </div>

        {/* Action: Switch to User view */}
        <div className="p-4 border-b border-slate-800">
          <NavLink
            to="/dashboard"
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition-colors border border-slate-700"
          >
            <ArrowLeft size={14} /> Back to App
          </NavLink>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {adminNavItems.map(({ label, icon: Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive 
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 cursor-pointer'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
               <span className="text-slate-300 font-semibold text-sm">
                 A
               </span>
            </div>
            <div className="flex-1 min-w-0 text-white">
              <p className="text-sm font-medium truncate">Super Admin</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors border border-transparent hover:border-red-400/20"
          >
            <LogOut size={14} />
            Secure Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
