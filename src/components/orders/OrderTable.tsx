import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { CustomerOrder } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';

interface Props {
  onEdit: (order: CustomerOrder) => void;
}

export default function OrderTable({ onEdit }: Props) {
  const { orders, deleteOrder } = useOrderStore();
  const [contextMenu, setContextMenu] = useState<{ orderId: string; x: number; y: number } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleContextClick = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation();
    setContextMenu({ orderId, x: e.clientX, y: e.clientY });
  };

  const handleEdit = () => {
    if (!contextMenu) return;
    const order = orders.find((o) => o.id === contextMenu.orderId);
    if (order) onEdit(order);
    setContextMenu(null);
  };

  const handleDeletePrompt = () => {
    if (!contextMenu) return;
    setDeleteConfirm(contextMenu.orderId);
    setContextMenu(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      deleteOrder(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const columns = [
    'Customer', 'Email', 'Phone', 'Product', 'Qty',
    'Unit Price', 'Total', 'Status', 'Created By', 'Date', '',
  ];

  const statusStyle = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-50 text-emerald-700';
      case 'In progress': return 'bg-amber-50 text-amber-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-100">
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-400 text-sm">
                  No orders yet. Click <strong>Create Order</strong> to add one.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                  <td className="px-4 py-3 whitespace-nowrap font-medium text-slate-700">
                    {order.firstName} {order.lastName}
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{order.emailId}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{order.phoneNumber}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{order.product}</td>
                  <td className="px-4 py-3 text-slate-600">{order.quantity}</td>
                  <td className="px-4 py-3 text-slate-600">${order.unitPrice.toFixed(2)}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700">${order.totalAmount.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{order.createdBy}</td>
                  <td className="px-4 py-3 text-slate-400 whitespace-nowrap text-xs">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={(e) => handleContextClick(e, order.id)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition opacity-0 group-hover:opacity-100"
                    >
                      <MoreVertical size={15} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          ref={menuRef}
          className="fixed z-50 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 w-40"
          style={{ top: contextMenu.y, left: contextMenu.x }}
        >
          <button
            onClick={handleEdit}
            className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition"
          >
            <Edit2 size={13} className="text-slate-400" />
            Edit
          </button>
          <button
            onClick={handleDeletePrompt}
            className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition"
          >
            <Trash2 size={13} />
            Delete
          </button>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-80">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <Trash2 size={18} className="text-red-500" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Delete Order</h3>
            <p className="text-sm text-slate-500 mb-5">Are you sure you want to delete this order? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
