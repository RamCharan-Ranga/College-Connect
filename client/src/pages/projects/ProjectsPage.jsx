import { useState, useEffect } from 'react';
import { Search, FolderGit2, Heart, ExternalLink, Github, Upload, X } from 'lucide-react';
import { projectsApi } from '../../services/api/projects';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const { user } = useAuth();

  // Form State
  const [form, setForm] = useState({
    title: '',
    description: '',
    githubLink: '',
    demoLink: '',
    techStack: '', // Comma separated string for input
  });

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

  const handleLike = async (id) => {
    // In a real app we'd call an API endpoint, for now we just bump it locally
    setProjects(projects.map(p => p._id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Parse tech stack string into array
    const formattedData = {
      ...form,
      techStack: form.techStack.split(',').map(item => item.trim()).filter(Boolean),
      studentName: user.name,
      branch: user.branch,
      year: user.year,
    };

    try {
      const { data } = await projectsApi.createProject(formattedData);
      setProjects([data.data, ...projects]);
      setIsModalOpen(false);
      setForm({ title: '', description: '', githubLink: '', demoLink: '', techStack: '' });
      alert("Project submitted successfully! It will appear on the feed soon.");
    } catch (error) {
       console.error(error);
       alert(error.response?.data?.message || "Failed to submit project.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
           <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
             <FolderGit2 className="text-amber-400" size={32} /> Project Expo
           </h1>
           <p className="text-slate-300 max-w-xl">Explore innovative projects built by BVRIT students. Share your own work and build your developer portfolio.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-colors flex-shrink-0">
          <Upload size={18} /> Submit Project
        </button>
      </div>

      <div className="card p-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search technologies (e.g. React, Python)..." className="input pl-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-dashed border-surface-300">
             <FolderGit2 size={48} className="mx-auto text-slate-300 mb-4" />
             <h3 className="text-lg font-semibold text-slate-900">No projects yet</h3>
             <p className="text-slate-500">Be the first to submit a project!</p>
          </div>
        ) : projects.map((project) => (
          <div key={project._id} className={`card p-6 flex flex-col hover:shadow-lg transition-shadow border-t-4 ${project.featured ? 'border-amber-400' : 'border-transparent'}`}>
            <div className="flex justify-between items-start mb-4">
               <div>
                  <h3 className="text-xl font-bold text-slate-900 leading-tight">{project.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">by {project.studentName} ({project.branch})</p>
               </div>
               {project.featured && <span className="badge bg-amber-100 text-amber-800 text-[10px] py-0.5 px-2">Featured</span>}
            </div>

            <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">{project.description}</p>
            
            <div className="flex flex-wrap gap-1.5 mb-6">
                {project.techStack?.map((tech, i) => (
                   <span key={i} className="text-[10px] font-medium bg-surface-100 text-slate-600 px-2 py-1 rounded-md">{tech}</span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-surface-100">
               <div className="flex gap-2">
                 <button onClick={() => handleLike(project._id)} className="flex items-center gap-1.5 text-slate-500 hover:text-rose-500 transition-colors text-sm font-medium">
                    <Heart size={16} /> {project.likes}
                 </button>
               </div>
               <div className="flex gap-3">
                 {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-800 transition-colors">
                      <Github size={18} />
                    </a>
                 )}
                 {project.demoLink && (
                    <a href={project.demoLink} target="_blank" rel="noreferrer" className="text-primary-500 hover:text-primary-700 transition-colors">
                      <ExternalLink size={18} />
                    </a>
                 )}
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-fade-in max-h-[90vh] overflow-y-auto">
             <div className="flex items-center justify-between p-6 border-b border-surface-200 sticky top-0 bg-white z-10">
                <div>
                   <h3 className="text-xl font-bold text-slate-900">Submit Your Project</h3>
                   <p className="text-xs text-slate-500">Share your work with the college community</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
             </div>

             <form onSubmit={handleSubmit} className="p-6 space-y-5">
               <div className="space-y-1.5">
                  <label className="label">Project Title *</label>
                  <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="input" placeholder="e.g. AI Attendance System" />
               </div>

               <div className="space-y-1.5">
                  <label className="label">Description *</label>
                  <textarea required value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows="4" className="input resize-none" placeholder="What does this project do?"></textarea>
               </div>

               <div className="space-y-1.5">
                  <label className="label">Tech Stack *</label>
                  <input type="text" required value={form.techStack} onChange={(e) => setForm({...form, techStack: e.target.value})} className="input" placeholder="e.g. React, Node.js, MongoDB (comma separated)" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="label">GitHub Repository <span className="text-slate-400 font-normal">(Optional)</span></label>
                    <div className="relative">
                      <Github size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="url" value={form.githubLink} onChange={(e) => setForm({...form, githubLink: e.target.value})} className="input pl-10" placeholder="https://github.com/..." />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="label">Live Demo <span className="text-slate-400 font-normal">(Optional)</span></label>
                    <div className="relative">
                      <ExternalLink size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="url" value={form.demoLink} onChange={(e) => setForm({...form, demoLink: e.target.value})} className="input pl-10" placeholder="https://..." />
                    </div>
                  </div>
               </div>

               <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-surface-100">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary" disabled={submitting}>Cancel</button>
                 <button type="submit" className="btn-primary px-8" disabled={submitting}>
                    {submitting ? <Spinner size="sm" /> : 'Submit Project'}
                 </button>
               </div>
             </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
