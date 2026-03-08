import { useState, useEffect } from 'react';
import { Search, ShieldAlert, Trash2, Mail, GraduationCap } from 'lucide-react';
import { adminApi } from '../../services/api/admin';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await adminApi.getAllUsers();
      if (data.success) {
        setUsers(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const isSelf = id === currentUser?._id;
    if (isSelf) {
      alert("You cannot delete your own admin account from here.");
      return;
    }

    if (window.confirm('CRITICAL: Are you absolutely sure you want to permanently delete this user? This will also remove their associated data.')) {
      try {
        await adminApi.deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete user');
      }
    }
  };

  const handleToggleAdmin = async (id, currentRole) => {
    const isSelf = id === currentUser?._id;
    if (isSelf) {
      alert("You cannot strip your own admin privileges.");
      return;
    }

    const newRole = currentRole === 'admin' ? 'student' : 'admin';
    if (window.confirm(`Are you sure you want to change this user's role to ${newRole.toUpperCase()}?`)) {
      try {
         const { data } = await adminApi.updateUserRole(id, newRole);
         setUsers(users.map(u => u._id === id ? data.data : u));
      } catch (error) {
        console.error(error);
        alert('Failed to update user role');
      }
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
          <p className="text-slate-500 text-sm">View all registered students and manage admin privileges.</p>
        </div>
      </div>

      <div className="card p-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search name or email..." className="input pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-600">Total Users:</span>
          <span className="badge-primary px-3">{users.length}</span>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Academics</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {users.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No users found.</td></tr>
              ) : users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-100 flex items-center justify-center flex-shrink-0 border border-surface-200">
                         {u.avatar ? (
                           <img src={u.avatar} alt={u.name} className="w-full h-full rounded-full object-cover" />
                         ) : (
                           <span className="text-slate-500 font-semibold">{u.name?.charAt(0)?.toUpperCase()}</span>
                         )}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{u.name} {u._id === currentUser?._id && <span className="text-xs text-slate-400 font-normal ml-1">(You)</span>}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1.5"><Mail size={12}/> {u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {u.role === 'admin' ? (
                       <span className="badge bg-purple-50 text-purple-700 flex items-center gap-1 w-fit"><ShieldAlert size={12}/> System Admin</span>
                    ) : (
                       <span className="badge bg-slate-100 text-slate-600 w-fit capitalize">{u.role}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {u.role !== 'admin' ? (
                       <div className="text-sm text-slate-600 space-y-0.5">
                          <p className="flex items-center gap-1.5 font-medium"><GraduationCap size={14} className="text-slate-400" /> {u.branch} - Year {u.year}</p>
                          {u.rollNumber && <p className="text-xs text-slate-400 font-mono pl-5">{u.rollNumber}</p>}
                       </div>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button 
                         onClick={() => handleToggleAdmin(u._id, u.role)} 
                         disabled={u._id === currentUser?._id}
                         className={`btn-secondary text-xs px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed`}
                       >
                         {u.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                       </button>
                      <button 
                         onClick={() => handleDelete(u._id)} 
                         disabled={u._id === currentUser?._id}
                         className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                         title="Delete User"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
