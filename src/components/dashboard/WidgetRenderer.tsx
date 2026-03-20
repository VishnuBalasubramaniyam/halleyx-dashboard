import { DashboardWidget } from '../../types';
import KPIWidget from '../widgets/KPIWidget';
import ChartWidget from '../widgets/ChartWidget';
import PieChartWidget from '../widgets/PieChartWidget';
import TableWidget from '../widgets/TableWidget';

interface Props {
  widget: DashboardWidget;
}

export default function WidgetRenderer({ widget }: Props) {
  switch (widget.type) {
    case 'kpi':
      return <KPIWidget widget={widget} />;
    case 'bar':
    case 'line':
    case 'area':
    case 'scatter':
      return <ChartWidget widget={widget} />;
    case 'pie':
      return <PieChartWidget widget={widget} />;
    case 'table':
      return <TableWidget />;
    default:
      return (
        <div className="h-full flex items-center justify-center text-slate-400 text-sm">
          Unknown widget type
        </div>
      );
  }
}
