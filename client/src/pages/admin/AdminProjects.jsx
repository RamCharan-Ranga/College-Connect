import { useState, useEffect } from 'react';
import { Search, CheckCircle, XCircle, Trash2, ExternalLink } from 'lucide-react';
import { projectsApi } from '../../services/api/projects';
import Spinner from '../../components/ui/Spinner';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await projectsApi.getAllProjects();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch projects', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this project?')) {
      try {
        await projectsApi.deleteProject(id);
        setProjects(projects.filter(p => p._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete project');
      }
    }
  };

  const handleToggleFeature = async (project) => {
    try {
      const { data } = await projectsApi.updateProject(project._id, { featured: !project.featured });
      setProjects(projects.map(p => p._id === project._id ? data.data : p));
    } catch (error) {
      console.error(error);
      alert('Failed to update project status');
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Project Verification</h2>
          <p className="text-slate-500 text-sm">Review student submissions and feature top projects.</p>
        </div>
      </div>

      <div className="card p-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search by student or title..." className="input pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-600">Total Projects:</span>
          <span className="badge-primary px-3">{projects.length}</span>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Project Details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Student Info</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Links</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {projects.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-8 text-center text-slate-500">No projects submitted yet.</td></tr>
              ) : projects.map((project) => (
                <tr key={project._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{project.title}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.techStack?.slice(0, 3).map(tech => (
                         <span key={tech} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">{tech}</span>
                      ))}
                      {project.techStack?.length > 3 && <span className="text-[10px] px-1.5 py-0.5 text-slate-400">+{project.techStack.length - 3}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <p className="text-sm font-medium text-slate-900">{project.studentName}</p>
                     <p className="text-xs text-slate-500">{project.branch} - Year {project.year}</p>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                        {project.githubLink && (
                          <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700" title="GitHub">
                             <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                          </a>
                        )}
                        {project.demoLink && (
                          <a href={project.demoLink} target="_blank" rel="noreferrer" className="text-primary-500 hover:text-primary-600" title="Live Demo">
                            <ExternalLink size={18} />
                          </a>
                        )}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                    {project.featured ? (
                       <span className="badge badge-success flex items-center gap-1 w-fit"><CheckCircle size={12}/> Featured</span>
                    ) : (
                       <span className="badge bg-slate-100 text-slate-600 flex items-center gap-1 w-fit"><XCircle size={12}/> Standard</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleToggleFeature(project)} 
                        className={`btn-secondary text-xs px-3 py-1.5 ${project.featured ? 'border-amber-200 text-amber-700 hover:bg-amber-50' : ''}`}
                      >
                        {project.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button onClick={() => handleDelete(project._id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Project">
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

export default AdminProjects;
