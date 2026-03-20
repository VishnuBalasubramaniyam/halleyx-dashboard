import { useOrderStore } from '../../store/useOrderStore';
import { useDashboardStore } from '../../store/useDashboardStore';
import { filterOrdersByDate } from '../../utils/dataUtils';

export default function TableWidget() {
  const orders = useOrderStore((s) => s.orders);
  const dateRange = useDashboardStore((s) => s.dateRange);
  const filtered = filterOrdersByDate(orders, dateRange);

  const cols = ['Customer', 'Product', 'Qty', 'Unit Price', 'Total', 'Status', 'Created By'];

  return (
    <div className="h-full overflow-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="border-b border-slate-100">
            {cols.map((c) => (
              <th key={c} className="text-left px-3 py-2 text-slate-400 font-medium whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={cols.length} className="px-3 py-6 text-center text-slate-400">
                No data available
              </td>
            </tr>
          ) : (
            filtered.map((o) => (
              <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2 whitespace-nowrap">
                  {o.firstName} {o.lastName}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">{o.product}</td>
                <td className="px-3 py-2">{o.quantity}</td>
                <td className="px-3 py-2">${o.unitPrice.toFixed(2)}</td>
                <td className="px-3 py-2 font-medium">${o.totalAmount.toFixed(2)}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      o.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : o.status === 'In progress'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">{o.createdBy}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
