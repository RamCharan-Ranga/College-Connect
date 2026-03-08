import { Github, ExternalLink, Trash2, Pencil } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ProjectCard = ({ project, onDelete, onEdit }) => {
  const { user } = useAuth();
  const canEdit = user?._id === project.uploadedBy?._id || user?.role === 'admin';

  return (
    <div className="card-hover group flex flex-col h-full">
      {/* Screenshot */}
      <div className="h-40 rounded-lg overflow-hidden bg-surface-100 mb-4 flex-shrink-0">
        {project.screenshots?.length > 0 ? (
          <img
            src={project.screenshots[0]}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full gradient-bg flex items-center justify-center">
            <Github size={36} className="text-white opacity-50" />
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <span className="badge-primary badge mr-2">{project.branch}</span>
            <span className="text-xs text-slate-400">Year {project.year}</span>
          </div>
          {canEdit && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {onEdit && (
                <button onClick={() => onEdit(project)} className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Pencil size={13} />
                </button>
              )}
              {onDelete && (
                <button onClick={() => onDelete(project._id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          )}
        </div>

        <h3 className="font-semibold text-slate-900 mb-1 line-clamp-1">{project.title}</h3>
        <p className="text-xs text-slate-500 mb-2">by {project.studentName}</p>
        <p className="text-muted line-clamp-2 flex-1 mb-4">{project.description}</p>

        {/* Tech stack */}
        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 4).map((t) => (
              <span key={t} className="px-2 py-0.5 text-xs bg-surface-100 text-slate-600 rounded-md font-medium">{t}</span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-slate-400">+{project.techStack.length - 4}</span>
            )}
          </div>
        )}

        {/* Links */}
        <div className="flex gap-2">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 text-xs py-2">
              <Github size={13} />
              Code
            </a>
          )}
          {project.demoLink && (
            <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 text-xs py-2">
              <ExternalLink size={13} />
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
