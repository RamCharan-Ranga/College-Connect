import { useState, useEffect } from 'react';
import { TrendingUp, Briefcase, Award, GraduationCap } from 'lucide-react';
import { placementsApi } from '../../services/api/placements';
import Spinner from '../../components/ui/Spinner';

const PlacementsPage = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const { data } = await placementsApi.getStats();
      if (data.success) {
        setStats(Array.isArray(data.data) ? data.data : [data.data]);
      }
    } catch (error) {
      console.error('Failed to fetch placements', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  // Find latest year stats to feature
  const latestStats = stats.length > 0 ? stats[0] : null;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <TrendingUp className="text-emerald-200" size={32} /> Placement Analytics
        </h1>
        <p className="text-emerald-100 max-w-xl">Explore year-on-year placement trends, top recruiting companies, and hiring statistics at BVRIT.</p>
      </div>

      {latestStats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
           <div className="card bg-gradient-to-br from-emerald-50 to-white border-emerald-100 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><Award size={24} /></div>
              <div>
                 <p className="text-sm font-medium text-slate-500">Highest Package</p>
                 <p className="text-2xl font-bold text-slate-900">{latestStats.highestPackage} LPA</p>
              </div>
           </div>
           
           <div className="card bg-gradient-to-br from-blue-50 to-white border-blue-100 flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Briefcase size={24} /></div>
              <div>
                 <p className="text-sm font-medium text-slate-500">Companies Visited</p>
                 <p className="text-2xl font-bold text-slate-900">{latestStats.companiesVisited}+</p>
              </div>
           </div>

           <div className="card bg-gradient-to-br from-purple-50 to-white border-purple-100 flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><TrendingUp size={24} /></div>
              <div>
                 <p className="text-sm font-medium text-slate-500">Average Package</p>
                 <p className="text-2xl font-bold text-slate-900">{latestStats.averagePackage} LPA</p>
              </div>
           </div>

           <div className="card bg-gradient-to-br from-amber-50 to-white border-amber-100 flex items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><GraduationCap size={24} /></div>
              <div>
                 <p className="text-sm font-medium text-slate-500">Total Offers</p>
                 <p className="text-2xl font-bold text-slate-900">{latestStats.offersReceived}</p>
              </div>
           </div>
        </div>
      ) : (
        <div className="card text-center p-8 bg-slate-50 border-dashed border-slate-200">
           <p className="text-slate-500">No placement records available yet.</p>
        </div>
      )}

      {stats.length > 0 && (
         <div className="card p-0 overflow-hidden">
            <div className="p-6 border-b border-surface-100">
               <h3 className="text-lg font-bold text-slate-900">Year-on-Year Statistics</h3>
               <p className="text-sm text-slate-500">Detailed breakdown of historical placement data</p>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-surface-200">
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Academic Year</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Placement Rate</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Highest (LPA)</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Average (LPA)</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Companies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-200">
                    {stats.map((stat) => {
                       const placementRef = Math.round((stat.totalPlaced / Math.max(stat.totalStudents, 1)) * 100);
                       return (
                         <tr key={stat._id} className="hover:bg-slate-50 transition-colors">
                           <td className="px-6 py-4 font-bold text-slate-900">{stat.academicYear}</td>
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <span className="font-semibold text-emerald-600">{placementRef}%</span>
                                 <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                                     <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${placementRef}%` }}></div>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 font-semibold text-slate-700">{stat.highestPackage}</td>
                           <td className="px-6 py-4 text-slate-600">{stat.averagePackage}</td>
                           <td className="px-6 py-4 text-slate-600">{stat.companiesVisited}</td>
                         </tr>
                       );
                    })}
                  </tbody>
               </table>
            </div>
         </div>
      )}
    </div>
  );
};

export default PlacementsPage;
