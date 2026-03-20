import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DashboardWidget, DateRange } from '../types';

interface DashboardStore {
  widgets: DashboardWidget[];
  savedWidgets: DashboardWidget[];
  dateRange: DateRange;
  setWidgets: (widgets: DashboardWidget[]) => void;
  saveConfiguration: () => void;
  setDateRange: (range: DateRange) => void;
  updateWidget: (widget: DashboardWidget) => void;
  deleteWidget: (id: string) => void;
}

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      widgets: [],
      savedWidgets: [],
      dateRange: 'all',
      setWidgets: (widgets) => set({ widgets }),
      saveConfiguration: () =>
        set({ savedWidgets: get().widgets }),
      setDateRange: (dateRange) => set({ dateRange }),
      updateWidget: (widget) =>
        set((state) => ({
          widgets: state.widgets.map((w) => (w.id === widget.id ? widget : w)),
        })),
      deleteWidget: (id) =>
        set((state) => ({
          widgets: state.widgets.filter((w) => w.id !== id),
        })),
    }),
    { name: 'halleyx-dashboard' }
  )
);
