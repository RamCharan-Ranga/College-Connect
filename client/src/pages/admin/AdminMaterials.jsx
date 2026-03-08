import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X, FileText, Download } from 'lucide-react';
import { materialsApi } from '../../services/api/materials';
import Spinner from '../../components/ui/Spinner';

const BRANCHES = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AIDS', 'AIML', 'All'];
const MATERIAL_TYPES = ['Notes', 'Question Paper', 'Lab Manual', 'Reference Book', 'Assignment', 'Other'];

const AdminMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    title: '',
    subject: '',
    branch: 'CSE',
    semester: 1,
    type: 'Notes',
    fileUrl: '',
    fileName: '',
  });

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const { data } = await materialsApi.getAllMaterials();
      if (data.success) setMaterials(data.data);
    } catch (error) {
      console.error('Failed to fetch materials', error);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingMaterial(null);
    setForm({
      title: '',
      subject: '',
      branch: 'CSE',
      semester: 1,
      type: 'Notes',
      fileUrl: '',
      fileName: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (material) => {
    setEditingMaterial(material);
    setForm(material);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this study material?')) {
      try {
        await materialsApi.deleteMaterial(id);
        setMaterials(materials.filter(m => m._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete material');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingMaterial) {
        const { data } = await materialsApi.updateMaterial(editingMaterial._id, form);
        setMaterials(materials.map(m => m._id === editingMaterial._id ? data.data : m));
      } else {
        const { data } = await materialsApi.createMaterial(form);
        setMaterials([data.data, ...materials]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to save material');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Study Materials Admin</h2>
          <p className="text-slate-500 text-sm">Upload and manage PDFs, notes, and question papers.</p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex-shrink-0">
          <Plus size={18} /> Upload Material
        </button>
      </div>

      <div className="card p-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search subject or title..." className="input pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-600">Total Files:</span>
          <span className="badge-primary px-3">{materials.length}</span>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Document Details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Target</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {materials.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No materials uploaded yet.</td></tr>
              ) : materials.map((material) => (
                <tr key={material._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                       <div className="p-2 bg-red-50 text-red-500 rounded-lg">
                         <FileText size={20} />
                       </div>
                       <div>
                         <p className="font-semibold text-slate-900">{material.title}</p>
                         <p className="text-sm text-slate-500">{material.subject}</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className="text-sm font-medium text-slate-800">{material.branch}</span>
                     <p className="text-xs text-slate-500 mt-0.5">Semester {material.semester}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge bg-indigo-50 text-indigo-700">{material.type}</span>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Download size={12}/> {material.downloads} DLs</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEditModal(material)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(material._id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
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
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-surface-200">
              <h3 className="text-xl font-bold text-slate-900">{editingMaterial ? 'Edit Material' : 'Upload New Material'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="label">Title *</label>
                  <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="input" placeholder="e.g. Unit 1 Complete Notes" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Subject *</label>
                  <input type="text" required value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} className="input" placeholder="e.g. Data Structures" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Type *</label>
                  <select required value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="input">
                    {MATERIAL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="label">Target Branch *</label>
                  <select required value={form.branch} onChange={(e) => setForm({...form, branch: e.target.value})} className="input">
                    {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="label">Semester *</label>
                  <input type="number" required min="1" max="8" value={form.semester} onChange={(e) => setForm({...form, semester: Number(e.target.value)})} className="input" />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="label">File Drive Link / Direct URL *</label>
                  <input type="url" required value={form.fileUrl} onChange={(e) => setForm({...form, fileUrl: e.target.value})} className="input" placeholder="https://drive.google.com/..." />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-surface-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary" disabled={submitting}>Cancel</button>
                <button type="submit" className="btn-primary px-8" disabled={submitting}>
                  {submitting ? <Spinner size="sm" /> : editingMaterial ? 'Save Changes' : 'Publish Resource'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMaterials;
