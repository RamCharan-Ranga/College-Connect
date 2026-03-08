import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'];

const customTooltipStyle = {
  contentStyle: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.07)', fontSize: '13px' },
};

export const BranchWiseChart = ({ data = [] }) => (
  <div className="card">
    <h3 className="section-title mb-6">Branch-wise Placements</h3>
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="branch" tick={{ fontSize: 12, fill: '#64748b' }} />
        <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
        <Tooltip {...customTooltipStyle} />
        <Bar dataKey="placed" fill="#6366f1" radius={[6, 6, 0, 0]} name="Placed" />
        <Bar dataKey="total" fill="#e0e7ff" radius={[6, 6, 0, 0]} name="Total" />
        <Legend />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const PackageDistributionChart = ({ data = [] }) => (
  <div className="card">
    <h3 className="section-title mb-6">Package Distribution</h3>
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={3}
          dataKey="count"
          nameKey="range"
          label={({ range, percent }) => `${range} (${(percent * 100).toFixed(0)}%)`}
          labelLine={false}
        >
          {data.map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip {...customTooltipStyle} />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export const YearTrendChart = ({ data = [] }) => (
  <div className="card">
    <h3 className="section-title mb-6">Year-wise Placement Trend</h3>
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
        <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
        <Tooltip {...customTooltipStyle} />
        <Legend />
        <Line type="monotone" dataKey="placed" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} name="Placed" />
        <Line type="monotone" dataKey="averagePackage" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} name="Avg Package (LPA)" />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const PlacementCharts = ({ stats }) => {
  if (!stats) return null;
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <BranchWiseChart data={stats.branchWise} />
      <PackageDistributionChart data={stats.packageDistribution} />
      <div className="xl:col-span-2">
        <YearTrendChart data={stats.yearTrend} />
      </div>
    </div>
  );
};

export default PlacementCharts;
