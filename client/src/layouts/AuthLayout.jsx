import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/ui/Spinner';

const AuthLayout = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-2xl shadow-lg mb-4">
            <span className="text-2xl font-black text-gradient">CC</span>
          </div>
          <h1 className="text-2xl font-bold text-white">College Connect</h1>
          <p className="text-indigo-200 text-sm mt-1">BVRIT Student Portal</p>
        </div>
        <div className="card shadow-modal">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
