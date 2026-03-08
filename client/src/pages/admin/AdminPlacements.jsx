import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X, Briefcase, TrendingUp } from 'lucide-react';
import { placementsApi } from '../../services/api/placements';
import Spinner from '../../components/ui/Spinner';

const AdminPlacements = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStat, setEditingStat] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    academicYear: '',
    totalStudents: 0,
    totalPlaced: 0,
    highestPackage: 0,
    averagePackage: 0,
    lowestPackage: 0,
    companiesVisited: 0,
    offersReceived: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const { data } = await placementsApi.getStats();
      if (data.success) {
        // Use the returned data if it's an array, otherwise wrap it
        setStats(Array.isArray(data.data) ? data.data : [data.data]);
      }
    } catch (error) {
      console.error('Failed to fetch placement stats', error);
      // alert('Failed to load placement stats.');
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingStat(null);
    setForm({
      academicYear: '2023-24',
      totalStudents: 0,
      totalPlaced: 0,
      highestPackage: 0,
      averagePackage: 0,
      lowestPackage: 0,
      companiesVisited: 0,
      offersReceived: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (stat) => {
    setEditingStat(stat);
    setForm(stat);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this placement record?')) {
      try {
        await placementsApi.deleteStats(id);
        setStats(stats.filter(s => s._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete placement record');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingStat) {
        const { data } = await placementsApi.updateStats(editingStat._id, form);
        setStats(stats.map(s => s._id === editingStat._id ? data.data : s));
      } else {
        const { data } = await placementsApi.createStats(form);
        setStats([data.data, ...stats]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to save placement record');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Placement Controls</h2>
          <p className="text-slate-500 text-sm">Manage annual placement statistics and overview data.</p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex-shrink-0">
          <Plus size={18} /> Add Yearly Record
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Academic Year</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Students (Total/Placed)</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Packages (Highest/Avg)</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Companies</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {stats.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-8 text-center text-slate-500">No placement records found. Click "Add Yearly Record" to create one.</td></tr>
              ) : stats.map((stat) => (
                <tr key={stat._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="badge bg-primary-50 text-primary-700 font-bold">{stat.academicYear}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className="text-slate-900 font-medium">{stat.totalPlaced}</span>
                       <span className="text-slate-400">/</span>
                       <span className="text-slate-500 font-medium">{stat.totalStudents}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col gap-1 text-sm">
                      <span className="flex items-center gap-1.5 text-green-600 font-medium"><TrendingUp size={14} /> {stat.highestPackage} LPA</span>
                      <span className="text-slate-500">Avg: {stat.averagePackage} LPA</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Briefcase size={16} className="text-slate-400" />
                      <span className="font-semibold">{stat.companiesVisited}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEditModal(stat)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(stat._id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-surface-200 sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold text-slate-900">{editingStat ? 'Edit Record' : 'Create Yearly Record'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="label">Academic Year *</label>
                <input type="text" required value={form.academicYear} onChange={(e) => setForm({...form, academicYear: e.target.value})} className="input" placeholder="e.g. 2023-24" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="label">Total Students *</label>
                  <input type="number" required min="0" value={form.totalStudents} onChange={(e) => setForm({...form, totalStudents: Number(e.target.value)})} className="input" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Total Placed *</label>
                  <input type="number" required min="0" value={form.totalPlaced} onChange={(e) => setForm({...form, totalPlaced: Number(e.target.value)})} className="input" />
                </div>

                <div className="space-y-1.5">
                  <label className="label">Highest Package (LPA) *</label>
                  <input type="number" step="0.1" required min="0" value={form.highestPackage} onChange={(e) => setForm({...form, highestPackage: Number(e.target.value)})} className="input" />
                </div>

                <div className="space-y-1.5">
                  <label className="label">Average Package (LPA) *</label>
                  <input type="number" step="0.1" required min="0" value={form.averagePackage} onChange={(e) => setForm({...form, averagePackage: Number(e.target.value)})} className="input" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Lowest Package (LPA) *</label>
                  <input type="number" step="0.1" required min="0" value={form.lowestPackage} onChange={(e) => setForm({...form, lowestPackage: Number(e.target.value)})} className="input" />
                </div>

                <div className="space-y-1.5">
                  <label className="label">Companies Visited *</label>
                  <input type="number" required min="0" value={form.companiesVisited} onChange={(e) => setForm({...form, companiesVisited: Number(e.target.value)})} className="input" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Offers Received *</label>
                  <input type="number" required min="0" value={form.offersReceived} onChange={(e) => setForm({...form, offersReceived: Number(e.target.value)})} className="input" />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-surface-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary" disabled={submitting}>Cancel</button>
                <button type="submit" className="btn-primary px-8" disabled={submitting}>
                  {submitting ? <Spinner size="sm" /> : editingStat ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPlacements;
