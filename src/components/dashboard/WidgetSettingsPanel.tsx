import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { DashboardWidget, KPIConfig, ChartConfig, PieConfig, KPIMetric, Aggregation, DataFormat, ChartAxis, WidgetType } from '../../types';
import { useDashboardStore } from '../../store/useDashboardStore';

interface Props {
  widget: DashboardWidget | null;
  onClose: () => void;
}

const WIDGET_TYPE_LABELS: Record<WidgetType, string> = {
  bar: 'Bar Chart',
  line: 'Line Chart',
  area: 'Area Chart',
  scatter: 'Scatter Plot',
  pie: 'Pie Chart',
  table: 'Table',
  kpi: 'KPI Value',
};

const KPI_METRICS: KPIMetric[] = [
  'customerId','customerName','emailId','address','orderDate',
  'product','createdBy','status','totalAmount','unitPrice','quantity',
];
const KPI_METRIC_LABELS: Record<KPIMetric, string> = {
  customerId: 'Customer ID', customerName: 'Customer Name', emailId: 'Email ID',
  address: 'Address', orderDate: 'Order Date', product: 'Product',
  createdBy: 'Created By', status: 'Status', totalAmount: 'Total Amount',
  unitPrice: 'Unit Price', quantity: 'Quantity',
};

const CHART_AXES: ChartAxis[] = ['product','quantity','unitPrice','totalAmount','status','createdBy','duration'];
const CHART_AXIS_LABELS: Record<ChartAxis, string> = {
  product: 'Product', quantity: 'Quantity', unitPrice: 'Unit Price',
  totalAmount: 'Total Amount', status: 'Status', createdBy: 'Created By', duration: 'Duration',
};

export default function WidgetSettingsPanel({ widget, onClose }: Props) {
  const { updateWidget } = useDashboardStore();
  const [local, setLocal] = useState<DashboardWidget | null>(null);

  useEffect(() => {
    setLocal(widget ? JSON.parse(JSON.stringify(widget)) : null);
  }, [widget]);

  if (!local) return null;

  const isChart = ['bar','line','area','scatter'].includes(local.type);
  const isPie = local.type === 'pie';
  const isKPI = local.type === 'kpi';
  const isTable = local.type === 'table';

  const kpiConfig = local.config as KPIConfig;
  const chartConfig = local.config as ChartConfig;
  const pieConfig = local.config as PieConfig;

  const patchConfig = (patch: object) => {
    setLocal({ ...local, config: { ...local.config, ...patch } });
  };

  const handleSave = () => {
    if (local) updateWidget(local);
    onClose();
  };

  return (
    <div className="fixed inset-y-0 right-0 w-80 bg-white shadow-2xl border-l border-slate-200 flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">Configure</p>
          <h3 className="text-sm font-semibold text-slate-800 mt-0.5">{WIDGET_TYPE_LABELS[local.type]}</h3>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition">
          <X size={16} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">

        {/* Widget Title */}
        <section>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Widget Info</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Widget Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={local.title}
                onChange={(e) => setLocal({ ...local, title: e.target.value })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="Untitled"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Widget Type</label>
              <input
                type="text"
                value={WIDGET_TYPE_LABELS[local.type]}
                readOnly
                className="w-full border border-slate-100 rounded-lg px-3 py-2 text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Description</label>
              <textarea
                value={local.description ?? ''}
                onChange={(e) => setLocal({ ...local, description: e.target.value })}
                rows={2}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
                placeholder="Optional description..."
              />
            </div>
          </div>
        </section>

        {/* Widget Size */}
        <section>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Widget Size</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Width (Cols) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={local.widthCols}
                onChange={(e) => setLocal({ ...local, widthCols: Math.max(1, Number(e.target.value)) })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Height (Rows) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                min={2}
                value={local.heightRows}
                onChange={(e) => setLocal({ ...local, heightRows: Math.max(2, Number(e.target.value)) })}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
          </div>
        </section>

        {/* KPI Data Settings */}
        {isKPI && (
          <section>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Data Settings</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Select Metric <span className="text-red-400">*</span></label>
                <select
                  value={kpiConfig.metric}
                  onChange={(e) => patchConfig({ metric: e.target.value as KPIMetric })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {KPI_METRICS.map((m) => (
                    <option key={m} value={m}>{KPI_METRIC_LABELS[m]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Aggregation <span className="text-red-400">*</span></label>
                <select
                  value={kpiConfig.aggregation}
                  onChange={(e) => patchConfig({ aggregation: e.target.value as Aggregation })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {(['Sum','Average','Count'] as Aggregation[]).map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Data Format <span className="text-red-400">*</span></label>
                <select
                  value={kpiConfig.dataFormat}
                  onChange={(e) => patchConfig({ dataFormat: e.target.value as DataFormat })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {(['Number','Currency'] as DataFormat[]).map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Decimal Precision <span className="text-red-400">*</span></label>
                <input
                  type="number"
                  min={0}
                  max={6}
                  value={kpiConfig.decimalPrecision ?? 2}
                  onChange={(e) => patchConfig({ decimalPrecision: Math.max(0, Number(e.target.value)) })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
            </div>
          </section>
        )}

        {/* Chart Data Settings */}
        {isChart && (
          <section>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Data Settings</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">X-Axis Data <span className="text-red-400">*</span></label>
                <select
                  value={chartConfig.xAxis}
                  onChange={(e) => patchConfig({ xAxis: e.target.value as ChartAxis })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {CHART_AXES.map((a) => (
                    <option key={a} value={a}>{CHART_AXIS_LABELS[a]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Y-Axis Data <span className="text-red-400">*</span></label>
                <select
                  value={chartConfig.yAxis}
                  onChange={(e) => patchConfig({ yAxis: e.target.value as ChartAxis })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {CHART_AXES.map((a) => (
                    <option key={a} value={a}>{CHART_AXIS_LABELS[a]}</option>
                  ))}
                </select>
              </div>
            </div>

            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-5 mb-3">Styling</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Chart Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={chartConfig.chartColor || '#3575f5'}
                    onChange={(e) => patchConfig({ chartColor: e.target.value })}
                    className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={chartConfig.chartColor || '#3575f5'}
                    onChange={(e) => patchConfig({ chartColor: e.target.value })}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-400"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showLabel"
                  checked={chartConfig.showDataLabel ?? false}
                  onChange={(e) => patchConfig({ showDataLabel: e.target.checked })}
                  className="w-4 h-4 accent-brand-600 rounded"
                />
                <label htmlFor="showLabel" className="text-sm text-slate-600 cursor-pointer">Show data labels</label>
              </div>
            </div>
          </section>
        )}

        {/* Pie Data Settings */}
        {isPie && (
          <section>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Data Settings</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Chart Data <span className="text-red-400">*</span></label>
                <select
                  value={pieConfig.chartData}
                  onChange={(e) => patchConfig({ chartData: e.target.value as ChartAxis })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {CHART_AXES.map((a) => (
                    <option key={a} value={a}>{CHART_AXIS_LABELS[a]}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showLegend"
                  checked={pieConfig.showLegend ?? true}
                  onChange={(e) => patchConfig({ showLegend: e.target.checked })}
                  className="w-4 h-4 accent-brand-600 rounded"
                />
                <label htmlFor="showLegend" className="text-sm text-slate-600 cursor-pointer">Show legend</label>
              </div>
            </div>
          </section>
        )}

        {isTable && (
          <section>
            <p className="text-sm text-slate-400">The table displays all columns from Customer Orders data.</p>
          </section>
        )}
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-slate-100 flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex-1 px-4 py-2 text-sm bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-medium"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
