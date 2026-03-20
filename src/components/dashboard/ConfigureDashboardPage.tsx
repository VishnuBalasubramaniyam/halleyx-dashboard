import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GridLayout, { Layout } from 'react-grid-layout';
import { v4 as uuidv4 } from 'uuid';
import {
  BarChart2, TrendingUp, PieChart, Activity, Table2, Hash,
  Settings, Trash2, GripHorizontal, Save, ArrowLeft, ChevronDown, ChevronRight,
} from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import { DashboardWidget, WidgetType, KPIConfig, ChartConfig, PieConfig, TableConfig } from '../../types';
import WidgetRenderer from './WidgetRenderer';
import WidgetSettingsPanel from './WidgetSettingsPanel';

// ─── Widget palette definition ────────────────────────────────────────────────

interface PaletteItem {
  type: WidgetType;
  label: string;
  icon: React.ElementType;
  defaultW: number;
  defaultH: number;
}

const PALETTE: { group: string; items: PaletteItem[] }[] = [
  {
    group: 'Charts',
    items: [
      { type: 'bar',     label: 'Bar Chart',    icon: BarChart2,  defaultW: 6, defaultH: 4 },
      { type: 'line',    label: 'Line Chart',   icon: TrendingUp, defaultW: 6, defaultH: 4 },
      { type: 'pie',     label: 'Pie Chart',    icon: PieChart,   defaultW: 4, defaultH: 4 },
      { type: 'area',    label: 'Area Chart',   icon: Activity,   defaultW: 6, defaultH: 4 },
      
    ],
  },
  {
    group: 'Tables',
    items: [
      { type: 'table', label: 'Table', icon: Table2, defaultW: 12, defaultH: 5 },
    ],
  },
  {
    group: 'KPIs',
    items: [
      { type: 'kpi', label: 'KPI Value', icon: Hash, defaultW: 3, defaultH: 3 },
    ],
  },
];

// ─── Default configs per type ─────────────────────────────────────────────────

function makeDefaultConfig(type: WidgetType): KPIConfig | ChartConfig | PieConfig | TableConfig {
  switch (type) {
    case 'kpi':
      return { metric: 'totalAmount', aggregation: 'Sum', dataFormat: 'Currency', decimalPrecision: 2 } as KPIConfig;
    case 'bar':
    case 'line':
    case 'area':
    case 'scatter':
      return { xAxis: 'product', yAxis: 'totalAmount', chartColor: '#3575f5', showDataLabel: false } as ChartConfig;
    case 'pie':
      return { chartData: 'product', showLegend: true } as PieConfig;
    case 'table':
      return {} as TableConfig;
    default:
      return {};
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ConfigureDashboardPage() {
  const navigate = useNavigate();
  const { widgets, setWidgets, saveConfiguration } = useDashboardStore();
  const [settingsWidget, setSettingsWidget] = useState<DashboardWidget | null>(null);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({ Charts: true, Tables: true, KPIs: true });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Build grid layout from widgets
  const layout: Layout[] = widgets.map((w) => ({
    i: w.id,
    x: w.x,
    y: w.y,
    w: w.widthCols,
    h: w.heightRows,
    minH: 2,
    minW: 2,
  }));

  const handleLayoutChange = (newLayout: Layout[]) => {
    const updated = widgets.map((w) => {
      const l = newLayout.find((n) => n.i === w.id);
      if (!l) return w;
      return { ...w, x: l.x, y: l.y, widthCols: l.w, heightRows: l.h };
    });
    setWidgets(updated);
  };

  const addWidget = (item: PaletteItem) => {
    const id = uuidv4();
    const newWidget: DashboardWidget = {
      id,
      type: item.type,
      title: item.label,
      widthCols: item.defaultW,
      heightRows: item.defaultH,
      config: makeDefaultConfig(item.type),
      x: 0,
      y: Infinity,
    };
    setWidgets([...widgets, newWidget]);
  };

  const confirmDelete = (id: string) => {
    setDeleteConfirm(id);
  };

  const handleDelete = () => {
    if (deleteConfirm) {
      setWidgets(widgets.filter((w) => w.id !== deleteConfirm));
      setDeleteConfirm(null);
    }
  };

  const handleSave = () => {
    saveConfiguration();
    navigate('/');
  };

  const toggleGroup = (group: string) => {
    setOpenGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Palette */}
      <aside className="w-52 shrink-0 bg-white border-r border-slate-200 flex flex-col overflow-y-auto">
        <div className="px-4 py-3 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Widgets</p>
          <p className="text-xs text-slate-400 mt-0.5">Click to add to canvas</p>
        </div>

        <div className="flex-1 py-2">
          {PALETTE.map(({ group, items }) => (
            <div key={group} className="mb-1">
              <button
                onClick={() => toggleGroup(group)}
                className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-700 transition"
              >
                {openGroups[group] ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                {group}
              </button>
              {openGroups[group] && (
                <div className="px-2 space-y-1 pb-2">
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.type}
                        onClick={() => addWidget(item)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition group"
                      >
                        <Icon size={14} className="text-slate-400 group-hover:text-brand-500 shrink-0" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-slate-200 shrink-0">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition"
          >
            <ArrowLeft size={15} />
            Back
          </button>
          <p className="text-sm text-slate-500">
            {widgets.length === 0
              ? 'Click a widget from the left panel to add it to the canvas'
              : `${widgets.length} widget${widgets.length !== 1 ? 's' : ''} on canvas`}
          </p>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg hover:bg-brand-700 transition font-medium"
          >
            <Save size={14} />
            Save Configuration
          </button>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-auto bg-slate-50 p-4">
          {widgets.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
                <BarChart2 size={28} className="text-brand-400" />
              </div>
              <p className="text-slate-600 font-medium">No widgets added yet</p>
              <p className="text-sm text-slate-400 mt-1">Select a widget from the left panel to get started</p>
            </div>
          ) : (
            <GridLayout
              className="layout"
              layout={layout}
              cols={12}
              rowHeight={80}
              width={Math.max(900, window.innerWidth - 260)}
              onLayoutChange={handleLayoutChange}
              draggableHandle=".drag-handle"
              compactType="vertical"
              margin={[12, 12]}
            >
              {widgets.map((widget) => (
                <div key={widget.id} className="widget-card bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
                  {/* Widget Header */}
                  <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="drag-handle cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition shrink-0">
                        <GripHorizontal size={14} />
                      </span>
                      <span className="text-xs font-semibold text-slate-700 truncate">{widget.title}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setSettingsWidget(widget)}
                        className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-brand-600 transition"
                        title="Settings"
                      >
                        <Settings size={13} />
                      </button>
                      <button
                        onClick={() => confirmDelete(widget.id)}
                        className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Widget Body */}
                  <div className="flex-1 overflow-hidden p-2">
                    <WidgetRenderer widget={widget} />
                  </div>
                </div>
              ))}
            </GridLayout>
          )}
        </div>
      </div>

      {/* Settings Panel */}
      {settingsWidget && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setSettingsWidget(null)} />
          <WidgetSettingsPanel
            widget={settingsWidget}
            onClose={() => setSettingsWidget(null)}
          />
        </>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-80">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <Trash2 size={18} className="text-red-500" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Delete Widget</h3>
            <p className="text-sm text-slate-500 mb-5">Are you sure you want to remove this widget from the dashboard?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
