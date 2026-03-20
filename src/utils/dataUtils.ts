import { CustomerOrder, DateRange, KPIMetric, Aggregation, ChartAxis } from '../types';

// ─── Date Filtering ──────────────────────────────────────────────────────────

export function filterOrdersByDate(orders: CustomerOrder[], range: DateRange): CustomerOrder[] {
  if (range === 'all') return orders;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return orders.filter((o) => {
    const orderDate = new Date(o.orderDate);
    switch (range) {
      case 'today':
        return orderDate >= today;
      case '7days': {
        const d = new Date(today);
        d.setDate(d.getDate() - 7);
        return orderDate >= d;
      }
      case '30days': {
        const d = new Date(today);
        d.setDate(d.getDate() - 30);
        return orderDate >= d;
      }
      case '90days': {
        const d = new Date(today);
        d.setDate(d.getDate() - 90);
        return orderDate >= d;
      }
      case '365days': {
        const d = new Date(today);
        d.setDate(d.getDate() - 365);
        return orderDate >= d;
      }
      default:
        return true;
    }
  });
}

// ─── KPI Computation ──────────────────────────────────────────────────────────

const numericFields: Partial<Record<KPIMetric, keyof CustomerOrder>> = {
  totalAmount: 'totalAmount',
  unitPrice: 'unitPrice',
  quantity: 'quantity',
};

export function computeKPI(
  orders: CustomerOrder[],
  metric: KPIMetric,
  aggregation: Aggregation
): number {
  if (orders.length === 0) return 0;

  const field = numericFields[metric];
  if (!field && aggregation !== 'Count') return orders.length;
  if (aggregation === 'Count') return orders.length;

  const values = orders.map((o) => Number(o[field as keyof CustomerOrder] ?? 0));

  if (aggregation === 'Sum') return values.reduce((a, b) => a + b, 0);
  if (aggregation === 'Average') return values.reduce((a, b) => a + b, 0) / values.length;
  return values.length;
}

// ─── Chart Data Mapping ───────────────────────────────────────────────────────

const axisFieldMap: Record<ChartAxis, keyof CustomerOrder> = {
  product: 'product',
  quantity: 'quantity',
  unitPrice: 'unitPrice',
  totalAmount: 'totalAmount',
  status: 'status',
  createdBy: 'createdBy',
  duration: 'orderDate',
};

export function buildChartData(
  orders: CustomerOrder[],
  xAxis: ChartAxis,
  yAxis: ChartAxis
): Array<Record<string, string | number>> {
  const xField = axisFieldMap[xAxis];
  const yField = axisFieldMap[yAxis];

  // Group by x, sum y
  const map = new Map<string, number>();
  orders.forEach((o) => {
    const key = String(o[xField]);
    const val = Number(o[yField]) || 0;
    map.set(key, (map.get(key) ?? 0) + val);
  });

  return Array.from(map.entries()).map(([x, y]) => ({
    [xAxis]: x,
    [yAxis]: y,
  }));
}

export function buildPieData(
  orders: CustomerOrder[],
  field: ChartAxis
): Array<{ name: string; value: number }> {
  const f = axisFieldMap[field];
  const map = new Map<string, number>();
  orders.forEach((o) => {
    const key = String(o[f]);
    map.set(key, (map.get(key) ?? 0) + 1);
  });
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}

// ─── Label helpers ────────────────────────────────────────────────────────────

export const AXIS_LABELS: Record<ChartAxis, string> = {
  product: 'Product',
  quantity: 'Quantity',
  unitPrice: 'Unit Price ($)',
  totalAmount: 'Total Amount ($)',
  status: 'Status',
  createdBy: 'Created By',
  duration: 'Order Date',
};

export const METRIC_LABELS: Record<KPIMetric, string> = {
  customerId: 'Customer ID',
  customerName: 'Customer Name',
  emailId: 'Email ID',
  address: 'Address',
  orderDate: 'Order Date',
  product: 'Product',
  createdBy: 'Created By',
  status: 'Status',
  totalAmount: 'Total Amount',
  unitPrice: 'Unit Price',
  quantity: 'Quantity',
};
