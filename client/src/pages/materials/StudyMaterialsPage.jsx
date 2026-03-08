import { useState, useEffect } from 'react';
import { Search, BookOpen, FileText, Download, Filter } from 'lucide-react';
import { materialsApi } from '../../services/api/materials';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';

const StudyMaterialsPage = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterBranch, setFilterBranch] = useState('All');
  
  const { user } = useAuth();

  useEffect(() => {
    // Default to user's branch
    if (user?.branch) {
      setFilterBranch(user.branch);
    }
  }, [user]);

  useEffect(() => {
    fetchMaterials();
  }, [filterBranch]);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const params = filterBranch && filterBranch !== 'All' ? { branch: filterBranch } : {};
      const { data } = await materialsApi.getAllMaterials(params);
      if (data.success) {
        setMaterials(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch materials', error);
    } finally {
      setLoading(false);
    }
  };

  const branches = ['All', 'CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AIDS', 'AIML'];

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-700 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <BookOpen className="text-cyan-200" size={32} /> Central Library Vault
        </h1>
        <p className="text-blue-100 max-w-xl">Access unit notes, previous year question papers, lab manuals, and assignments organized by branch and semester.</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide w-full md:w-auto">
          <Filter size={16} className="text-slate-400 mr-2 flex-shrink-0" />
          {branches.map(b => (
            <button
              key={b}
              onClick={() => setFilterBranch(b)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
                filterBranch === b
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-surface-200'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64 flex-shrink-0">
           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
           <input type="text" placeholder="Search subjects..." className="input pl-9 h-10 w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-2">
        {materials.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-dashed border-surface-300">
             <FileText size={48} className="mx-auto text-slate-300 mb-4" />
             <h3 className="text-lg font-semibold text-slate-900">No materials found</h3>
             <p className="text-slate-500">No documents are available for the selected filters.</p>
          </div>
        ) : materials.map((material) => (
          <div key={material._id} className="card p-5 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
               <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                 <FileText size={24} />
               </div>
               <div className="flex-1 min-w-0">
                 <h3 className="text-base font-bold text-slate-900 truncate" title={material.title}>{material.title}</h3>
                 <p className="text-sm text-slate-500 truncate">{material.subject}</p>
               </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
                <span className="badge bg-slate-100 text-slate-600">{material.branch} - Sem {material.semester}</span>
                <span className="badge bg-indigo-50 text-indigo-700">{material.type}</span>
            </div>

            <div className="mt-auto pt-4 border-t border-surface-100 flex items-center justify-between">
               <span className="text-xs text-slate-400 flex items-center gap-1">
                 <Download size={14}/> {material.downloads} downloads
               </span>
               <a 
                 href={material.fileUrl} 
                 target="_blank" 
                 rel="noreferrer"
                 className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
               >
                 Open PDF <ExternalLink size={14} />
               </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyMaterialsPage;
