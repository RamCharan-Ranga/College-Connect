import { PackageOpen } from 'lucide-react';

const EmptyState = ({ icon: Icon = PackageOpen, title = 'Nothing here yet', description = '', action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center mb-4">
      <Icon size={28} className="text-slate-400" />
    </div>
    <h3 className="text-slate-700 font-semibold text-base mb-1">{title}</h3>
    {description && <p className="text-slate-400 text-sm max-w-xs mb-6">{description}</p>}
    {action && action}
  </div>
);

export default EmptyState;
