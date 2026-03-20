import { DashboardWidget, KPIConfig } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';
import { useDashboardStore } from '../../store/useDashboardStore';
import { filterOrdersByDate, computeKPI, METRIC_LABELS } from '../../utils/dataUtils';
import { TrendingUp } from 'lucide-react';

interface Props {
  widget: DashboardWidget;
}

export default function KPIWidget({ widget }: Props) {
  const orders = useOrderStore((s) => s.orders);
  const dateRange = useDashboardStore((s) => s.dateRange);
  const config = widget.config as KPIConfig;

  const filtered = filterOrdersByDate(orders, dateRange);
  const value = computeKPI(filtered, config.metric, config.aggregation);

  const formatted =
    config.dataFormat === 'Currency'
      ? `$${value.toFixed(config.decimalPrecision ?? 2)}`
      : value.toFixed(config.decimalPrecision ?? 0);

  const label = METRIC_LABELS[config.metric] ?? config.metric;

  return (
    <div className="h-full flex flex-col justify-between p-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
          <p className="text-xs text-slate-400 mt-0.5">{config.aggregation}</p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
          <TrendingUp size={15} className="text-brand-500" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800 font-mono">{formatted}</p>
        <p className="text-xs text-slate-400 mt-1">{filtered.length} record(s)</p>
      </div>
    </div>
  );
}
