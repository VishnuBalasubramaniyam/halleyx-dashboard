import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DashboardWidget, PieConfig } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';
import { useDashboardStore } from '../../store/useDashboardStore';
import { filterOrdersByDate, buildPieData } from '../../utils/dataUtils';

const COLORS = ['#3575f5', '#22d3ee', '#f59e0b', '#10b981', '#ef4444', '#a78bfa', '#fb923c'];

interface Props {
  widget: DashboardWidget;
}

export default function PieChartWidget({ widget }: Props) {
  const orders = useOrderStore((s) => s.orders);
  const dateRange = useDashboardStore((s) => s.dateRange);
  const config = widget.config as PieConfig;

  const filtered = filterOrdersByDate(orders, dateRange);
  const data = buildPieData(filtered, config.chartData);

  return (
    <div className="h-full w-full pt-1 pb-2">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="30%"
            outerRadius="65%"
            dataKey="value"
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
          {config.showLegend && (
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              iconType="circle"
              iconSize={8}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
