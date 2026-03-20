import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LabelList,
} from 'recharts';
import { DashboardWidget, ChartConfig } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';
import { useDashboardStore } from '../../store/useDashboardStore';
import { filterOrdersByDate, buildChartData, AXIS_LABELS } from '../../utils/dataUtils';

interface Props {
  widget: DashboardWidget;
}

export default function ChartWidget({ widget }: Props) {
  const orders = useOrderStore((s) => s.orders);
  const dateRange = useDashboardStore((s) => s.dateRange);
  const config = widget.config as ChartConfig;

  const filtered = filterOrdersByDate(orders, dateRange);
  const data = buildChartData(filtered, config.xAxis, config.yAxis);
  const color = config.chartColor || '#3575f5';

  const commonProps = {
    data,
    margin: { top: 8, right: 8, left: -16, bottom: 0 },
  };

  const axisStyle = { fontSize: 11, fill: '#94a3b8' };

  const renderContent = () => {
    const label = config.showDataLabel ? <LabelList dataKey={config.yAxis} position="top" style={{ fontSize: 10, fill: '#64748b' }} /> : null;

    switch (widget.type) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey={config.xAxis} tick={axisStyle} label={{ value: AXIS_LABELS[config.xAxis], position: 'insideBottom', offset: -2, fontSize: 10 }} />
            <YAxis tick={axisStyle} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
            <Bar dataKey={config.yAxis} fill={color} radius={[4, 4, 0, 0]}>
              {label}
            </Bar>
          </BarChart>
        );
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey={config.xAxis} tick={axisStyle} />
            <YAxis tick={axisStyle} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
            <Line type="monotone" dataKey={config.yAxis} stroke={color} strokeWidth={2} dot={{ r: 4, fill: color }} activeDot={{ r: 6 }}>
              {label}
            </Line>
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id={`grad-${widget.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey={config.xAxis} tick={axisStyle} />
            <YAxis tick={axisStyle} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
            <Area type="monotone" dataKey={config.yAxis} stroke={color} strokeWidth={2} fill={`url(#grad-${widget.id})`}>
              {label}
            </Area>
          </AreaChart>
        );
      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey={config.xAxis} tick={axisStyle} name={AXIS_LABELS[config.xAxis]} />
            <YAxis dataKey={config.yAxis} tick={axisStyle} name={AXIS_LABELS[config.yAxis]} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={data} fill={color} />
          </ScatterChart>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full w-full pt-1 pb-2">
      <ResponsiveContainer width="100%" height="100%">
        {renderContent() as React.ReactElement}
      </ResponsiveContainer>
    </div>
  );
}
