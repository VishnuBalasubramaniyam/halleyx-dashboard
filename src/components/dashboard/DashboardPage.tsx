import { useNavigate } from 'react-router-dom';
import { Settings2, LayoutDashboard } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import DateFilter from './DateFilter';
import WidgetRenderer from './WidgetRenderer';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { savedWidgets } = useDashboardStore();

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
        <DateFilter />
        <button
          onClick={() => navigate('/configure')}
          className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg hover:bg-brand-700 transition font-medium"
        >
          <Settings2 size={14} />
          Configure Dashboard
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {savedWidgets.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-20">
            <div className="w-20 h-20 rounded-3xl bg-brand-50 flex items-center justify-center mb-5">
              <LayoutDashboard size={32} className="text-brand-400" />
            </div>
            <h2 className="text-lg font-semibold text-slate-700 mb-2">No widgets configured</h2>
            <p className="text-sm text-slate-400 mb-6 max-w-xs">
              Click <strong>Configure Dashboard</strong> to add charts, tables, and KPI cards to your personalized dashboard.
            </p>
            <button
              onClick={() => navigate('/configure')}
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white text-sm rounded-lg hover:bg-brand-700 transition font-medium"
            >
              <Settings2 size={14} />
              Configure Dashboard
            </button>
          </div>
        ) : (
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
            }}
          >
            {savedWidgets.map((widget) => (
              <div
                key={widget.id}
                className="widget-card bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden"
                style={{
                  gridColumn: `span ${Math.min(widget.widthCols, 12)}`,
                  minHeight: `${widget.heightRows * 80}px`,
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 shrink-0">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-700 truncate">{widget.title}</h3>
                    {widget.description && (
                      <p className="text-xs text-slate-400 truncate mt-0.5">{widget.description}</p>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-hidden p-3">
                  <WidgetRenderer widget={widget} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
