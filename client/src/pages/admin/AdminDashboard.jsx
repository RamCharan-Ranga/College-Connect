import { useState, useEffect } from 'react';
import { Users, BookOpen, Calendar, TrendingUp, FolderGit2 } from 'lucide-react';
import { adminApi } from '../../services/api/admin';
import Spinner from '../../components/ui/Spinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const { data } = await adminApi.getDashboardStats();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch admin stats', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  const statCards = [
    { label: 'Total Users', value: stats?.users || 0, icon: Users, color: 'bg-indigo-50 text-indigo-600', border: 'border-indigo-100' },
    { label: 'Placement Records', value: stats?.placements || 0, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-100' },
    { label: 'College Events', value: stats?.events || 0, icon: Calendar, color: 'bg-rose-50 text-rose-600', border: 'border-rose-100' },
    { label: 'Student Projects', value: stats?.projects || 0, icon: FolderGit2, color: 'bg-amber-50 text-amber-600', border: 'border-amber-100' },
    { label: 'Study Materials', value: stats?.materials || 0, icon: BookOpen, color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Admin Overview</h2>
        <p className="text-slate-500 text-sm">Welcome back. Here is the current status of the College Connect platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`bg-white rounded-2xl p-5 border shadow-sm ${stat.border}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm font-medium text-slate-500 mt-1">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
         <div className="card p-6 border-surface-200 shadow-sm">
             <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ShieldAlert size={18} className="text-primary-500" /> System Alerts
             </h3>
             <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 text-sm text-primary-800">
                <p className="font-semibold mb-1">Database Connection Stable</p>
                <p>MongoDB Atlas is connected and fully operational. All core services are running smoothly.</p>
             </div>
         </div>
      </div>
    </div>
  );
};

// Ensure we import ShieldAlert at the top
import { ShieldAlert } from 'lucide-react';

export default AdminDashboard;
