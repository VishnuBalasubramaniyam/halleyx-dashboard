import { DateRange } from '../../types';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Calendar } from 'lucide-react';

const OPTIONS: { value: DateRange; label: string }[] = [
  { value: 'all', label: 'All time' },
  { value: 'today', label: 'Today' },
  { value: '7days', label: 'Last 7 Days' },
  { value: '30days', label: 'Last 30 Days' },
  { value: '90days', label: 'Last 90 Days' },
  { value: '365days', label: 'Last 365 Days' },
];

export default function DateFilter() {
  const { dateRange, setDateRange } = useDashboardStore();

  return (
    <div className="flex items-center gap-2">
      <Calendar size={15} className="text-slate-400 shrink-0" />
      <label className="text-sm text-slate-500 whitespace-nowrap">Show data for</label>
      <select
        value={dateRange}
        onChange={(e) => setDateRange(e.target.value as DateRange)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent cursor-pointer"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
