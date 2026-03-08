const StatsCard = ({ icon: Icon, label, value, color = 'primary', trend }) => {
  const colorMap = {
    primary: { bg: 'bg-primary-50', icon: 'text-primary-600', text: 'text-primary-600' },
    success: { bg: 'bg-emerald-50', icon: 'text-emerald-600', text: 'text-emerald-600' },
    warning: { bg: 'bg-amber-50', icon: 'text-amber-600', text: 'text-amber-600' },
    info: { bg: 'bg-sky-50', icon: 'text-sky-600', text: 'text-sky-600' },
    purple: { bg: 'bg-violet-50', icon: 'text-violet-600', text: 'text-violet-600' },
  };
  const c = colorMap[color] || colorMap.primary;

  return (
    <div className="stat-card animate-slide-up">
      <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={22} className={c.icon} />
      </div>
      <div>
        <p className="text-muted">{label}</p>
        <p className={`text-2xl font-bold mt-0.5 ${c.text}`}>{value}</p>
        {trend && <p className="text-xs text-slate-400 mt-0.5">{trend}</p>}
      </div>
    </div>
  );
};

export default StatsCard;
