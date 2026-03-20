import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CustomerOrder } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';
import OrderTable from './OrderTable';
import OrderFormModal from './OrderFormModal';

export default function CustomerOrderPage() {
  const { orders } = useOrderStore();
  const [showModal, setShowModal] = useState(false);
  const [editOrder, setEditOrder] = useState<CustomerOrder | null>(null);

  const handleEdit = (order: CustomerOrder) => {
    setEditOrder(order);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditOrder(null);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
        <div>
          <p className="text-sm text-slate-500">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg hover:bg-brand-700 transition font-medium"
        >
          <Plus size={15} />
          Create Order
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white mx-6 my-4 rounded-xl border border-slate-200">
        <OrderTable onEdit={handleEdit} />
      </div>

      {/* Modal */}
      {showModal && (
        <OrderFormModal order={editOrder} onClose={handleClose} />
      )}
    </div>
  );
}
