import { FileText, Download, Trash2, BookOpen, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { trackDownload } from '../../services/materialService';

const typeColors = {
  Notes: 'badge-primary',
  'Question Paper': 'badge-warning',
  'Lab Manual': 'badge-success',
  'Reference Book': 'badge-info',
  Assignment: 'badge-danger',
  Other: 'badge-primary',
};

const MaterialCard = ({ material, onDelete }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const handleDownload = async () => {
    try {
      await trackDownload(material._id);
      window.open(material.fileUrl, '_blank');
    } catch {
      window.open(material.fileUrl, '_blank');
    }
  };

  const fileSizeKB = material.fileSize ? (material.fileSize / 1024).toFixed(0) : null;

  return (
    <div className="card hover:shadow-card-hover transition-all duration-200 flex items-start gap-4">
      <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
        <FileText size={22} className="text-primary-600" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className={`badge ${typeColors[material.type] || 'badge-primary'}`}>{material.type}</span>
          <span className="badge badge-info">{material.branch}</span>
          <span className="text-xs text-slate-400">Sem {material.semester}</span>
        </div>
        <h3 className="font-semibold text-slate-900 truncate">{material.title}</h3>
        <p className="text-xs text-slate-500 flex items-center gap-3 mt-1">
          <span className="flex items-center gap-1"><BookOpen size={11} /> {material.subject}</span>
          {fileSizeKB && <span>{fileSizeKB} KB</span>}
          <span className="flex items-center gap-1"><Download size={11} /> {material.downloads} downloads</span>
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {new Date(material.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </p>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button onClick={handleDownload} className="btn-primary py-2 px-3">
          <Download size={14} />
          <span className="hidden sm:inline">Download</span>
        </button>
        {isAdmin && onDelete && (
          <button onClick={() => onDelete(material._id)} className="btn-danger py-2 px-3">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
};

export default MaterialCard;
