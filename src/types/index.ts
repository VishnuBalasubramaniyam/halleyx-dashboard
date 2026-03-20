// ─── Customer Order Types ───────────────────────────────────────────────────

export type Country = 'United States' | 'Canada' | 'Australia' | 'Singapore' | 'Hong Kong';

export type Product =
  | 'Fiber Internet 300 Mbps'
  | '5G Unlimited Mobile Plan'
  | 'Fiber Internet 1 Gbps'
  | 'Business Internet 500 Mbps'
  | 'VoIP Corporate Package';

export type OrderStatus = 'Pending' | 'In progress' | 'Completed';

export type CreatedBy =
  | 'Mr. Michael Harris'
  | 'Mr. Ryan Cooper'
  | 'Ms. Olivia Carter'
  | 'Mr. Lucas Martin';

export interface CustomerOrder {
  id: string;
  // Customer Information
  firstName: string;
  lastName: string;
  emailId: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  stateProvince: string;
  postalCode: string;
  country: Country;
  // Order Information
  product: Product;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  status: OrderStatus;
  createdBy: CreatedBy;
  orderDate: string; // ISO string
}

// ─── Dashboard / Widget Types ─────────────────────────────────────────────────

export type WidgetType = 'bar' | 'line' | 'area' | 'scatter' | 'pie' | 'table' | 'kpi';

export type DateRange = 'all' | 'today' | '7days' | '30days' | '90days' | '365days';

export type ChartAxis =
  | 'product'
  | 'quantity'
  | 'unitPrice'
  | 'totalAmount'
  | 'status'
  | 'createdBy'
  | 'duration';

export type KPIMetric =
  | 'customerId'
  | 'customerName'
  | 'emailId'
  | 'address'
  | 'orderDate'
  | 'product'
  | 'createdBy'
  | 'status'
  | 'totalAmount'
  | 'unitPrice'
  | 'quantity';

export type Aggregation = 'Sum' | 'Average' | 'Count';
export type DataFormat = 'Number' | 'Currency';

export interface KPIConfig {
  metric: KPIMetric;
  aggregation: Aggregation;
  dataFormat: DataFormat;
  decimalPrecision: number;
}

export interface ChartConfig {
  xAxis: ChartAxis;
  yAxis: ChartAxis;
  chartColor: string;
  showDataLabel: boolean;
}

export interface PieConfig {
  chartData: ChartAxis;
  showLegend: boolean;
}

export interface TableConfig {
  // Table shows all columns by default
}

export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  description?: string;
  widthCols: number;
  heightRows: number;
  config: KPIConfig | ChartConfig | PieConfig | TableConfig;
  // Grid position (managed by react-grid-layout)
  x: number;
  y: number;
}

export interface DashboardLayout {
  widgets: DashboardWidget[];
  savedAt?: string;
}
