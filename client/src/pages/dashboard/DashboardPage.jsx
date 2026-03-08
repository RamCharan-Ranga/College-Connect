import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../services/api/admin';
import { User, BookOpen, Calendar, TrendingUp } from 'lucide-react';
import Spinner from '../../components/ui/Spinner';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuickStats = async () => {
      try {
        const { data } = await adminApi.getDashboardStats();
        if (data.success) setStats(data.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuickStats();
  }, []);

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="card bg-gradient-to-r from-primary-600 to-primary-800 text-white p-8 overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
          <p className="text-primary-100 mb-6">You are viewing the College Connect dashboard for {user?.branch} - Year {user?.year}. Check out the latest updates below.</p>
          <div className="flex items-center gap-3">
            <span className="badge bg-white/20 text-white border-transparent">
               <User className="w-3 h-3 mr-1" /> Student Account
            </span>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current"><path d="M0,0 L100,0 L100,100 L0,100 Z" /></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="card hover:-translate-y-1 transition-transform cursor-pointer border-t-4 border-t-indigo-500">
             <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Calendar size={24} /></div>
                 <div>
                    <h3 className="font-bold text-slate-900 leading-tight">Upcoming Events</h3>
                    <p className="text-sm text-slate-500">{stats?.events || 0} active on campus</p>
                 </div>
             </div>
             <p className="text-sm text-slate-600 mb-4">View and register for technical symposiums, sports fests, and workshops.</p>
             <a href="/events" className="text-indigo-600 text-sm font-semibold hover:underline">Explore Events →</a>
         </div>

         <div className="card hover:-translate-y-1 transition-transform cursor-pointer border-t-4 border-t-blue-500">
             <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><BookOpen size={24} /></div>
                 <div>
                    <h3 className="font-bold text-slate-900 leading-tight">Study Materials</h3>
                    <p className="text-sm text-slate-500">{stats?.materials || 0} files available</p>
                 </div>
             </div>
             <p className="text-sm text-slate-600 mb-4">Download notes, old question papers, and lab manuals for {user?.branch}.</p>
             <a href="/materials" className="text-blue-600 text-sm font-semibold hover:underline">Access Vault →</a>
         </div>

         <div className="card hover:-translate-y-1 transition-transform cursor-pointer border-t-4 border-t-emerald-500">
             <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><TrendingUp size={24} /></div>
                 <div>
                    <h3 className="font-bold text-slate-900 leading-tight">Placement Stats</h3>
                    <p className="text-sm text-slate-500">Latest recruitment data</p>
                 </div>
             </div>
             <p className="text-sm text-slate-600 mb-4">View branch-wise placement statistics and top recruiting companies.</p>
             <a href="/placement" className="text-emerald-600 text-sm font-semibold hover:underline">View Analytics →</a>
         </div>
      </div>
    </div>
  );
};

export default DashboardPage;
