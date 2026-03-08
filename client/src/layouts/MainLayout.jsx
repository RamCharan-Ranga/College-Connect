import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar Placeholder */}
      <header className="bg-white shadow-sm px-6 py-4">
        <h1 className="text-xl font-semibold text-gray-800">College Connect</h1>
      </header>
      
      <div className="flex flex-1">
        {/* Sidebar Placeholder */}
        <aside className="w-64 bg-white border-r shadow-sm">
          <nav className="p-4 space-y-2">
            <div>Dashboard</div>
            <div>Placements</div>
            <div>Events</div>
            <div>Projects</div>
            <div>Study Materials</div>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
