import { useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/configure': 'Configure Dashboard',
  '/orders': 'Customer Orders',
};

export default function TopBar() {
  const { pathname } = useLocation();
  const title = titles[pathname] ?? 'Dashboard';

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <h1 className="text-base font-semibold text-slate-800">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition">
          <Search size={17} />
        </button>
        <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition relative">
          <Bell size={17} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-brand-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-bold ml-1">
          AD
        </div>
      </div>
    </header>
  );
}
