import { Link } from 'react-router-dom';
import { TrendingUp, Calendar, FolderGit2, BookOpen, ChevronRight, Shield, Users, Award } from 'lucide-react';

const features = [
  { icon: TrendingUp, title: 'Placement Statistics', desc: 'Interactive analytics dashboards with year-wise trends, branch-wise data, and package distribution.', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { icon: Calendar, title: 'Events Hub', desc: 'Stay updated on workshops, placement drives, cultural events, and technical fests.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: FolderGit2, title: 'Project Expo', desc: 'Showcase your projects to the world — Github links, demos, and screenshots all in one place.', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: BookOpen, title: 'Study Materials', desc: 'Access notes, previous question papers and lab manuals organized by branch and semester.', color: 'text-sky-600', bg: 'bg-sky-50' },
];

const stats = [
  { icon: Users, value: '2000+', label: 'Students' },
  { icon: Award, value: '92%', label: 'Placement Rate' },
  { icon: TrendingUp, value: '45 LPA', label: 'Highest Package' },
  { icon: Shield, value: '150+', label: 'Companies' },
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-surface-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-surface-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-sm">CC</span>
            </div>
            <span className="font-bold text-slate-900">College Connect</span>
            <span className="text-xs text-slate-400 hidden sm:inline">BVRIT</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm">Log in</Link>
            <Link to="/signup" className="btn-primary text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 text-center px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-8">
            <Shield size={14} />
            Only @bvrit.ac.in emails allowed
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
            Your college, <br />
            <span className="text-gradient">All in one place.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            Access placement stats, upcoming events, student projects, and study materials — all in a beautiful, intuitive portal built for BVRIT students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn-primary text-base px-8 py-3">
              Get Started Free <ChevronRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3">
              Already a student? Log in
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-white border-y border-surface-200">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <Icon size={24} className="text-primary-600 mx-auto mb-2" />
              <div className="text-3xl font-black text-slate-900">{value}</div>
              <div className="text-slate-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need, in one portal</h2>
            <p className="text-slate-500 max-w-xl mx-auto">A modern dashboard designed to give BVRIT students instant access to the information they need, beautifully organized.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="card card-hover group">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={22} className={color} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="gradient-bg rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to get connected?</h2>
            <p className="text-indigo-200 mb-8">Join your fellow BVRIT students on the platform built just for you.</p>
            <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors">
              Create Your Account <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 py-8 text-center text-slate-400 text-sm">
        <p>© 2024 College Connect · BVRIT · Built with ❤️ for students</p>
      </footer>
    </div>
  );
};

export default HomePage;
