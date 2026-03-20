import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CustomerOrder } from '../types';

interface OrderStore {
  orders: CustomerOrder[];
  addOrder: (order: CustomerOrder) => void;
  updateOrder: (order: CustomerOrder) => void;
  deleteOrder: (id: string) => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((state) => ({ orders: [...state.orders, order] })),
      updateOrder: (order) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === order.id ? order : o)),
        })),
      deleteOrder: (id) =>
        set((state) => ({ orders: state.orders.filter((o) => o.id !== id) })),
    }),
    { name: 'halleyx-orders' }
  )
);
