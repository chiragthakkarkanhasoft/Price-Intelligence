import type {
  BusinessMetric,
  CategoryBarItem,
  DashboardFilters,
  DonutSlice,
  KpiStat,
  MonitoringUpdate,
  PlatformCoverageRow,
  PriceAlert,
  PriceChangeMetric,
  QuickStat,
  ActionProduct,
} from "@/types/dashboard";

export type ApiTrend = "up" | "down" | "neutral";

export interface ApiMetricBlock {
  count: number;
  change: number;
  trend: ApiTrend;
  graph: number[];
}

export interface ApiStatusCount {
  count: number;
  percentage: number;
}

export interface ApiAdminDashboardResponse {
  success: boolean;
  message: string;
  timestamp: string;
  filters: {
    date_range: {
      from: string;
      to: string;
    };
    selected_category: string;
    selected_brand: string;
    selected_platform: string;
  };
  overview: {
    total_products_monitored: ApiMetricBlock;
    total_categories_monitored: ApiMetricBlock;
    platforms_tracked: ApiMetricBlock;
    total_sellers_captured: ApiMetricBlock;
    price_alerts: ApiMetricBlock;
    products_require_action: ApiMetricBlock;
  };
  platform_coverage: Array<{
    platform_id: number;
    platform: string;
    products_captured: number;
    successful_captures: number;
    complete_listings: number;
    missing_data: number;
    data_health: number;
  }>;
  platform_coverage_summary: {
    products_captured: number;
    successful_captures: number;
    complete_listings: number;
    missing_data: number;
    average_data_health: number;
  };
  top_categories: Array<{
    category: string;
    product_count: number;
  }>;
  products_requiring_action: Array<{
    id: number;
    image: string;
    product_name: string;
    brand: string;
    category: string;
    platform: string;
    current_price: number;
    competitor_price: number;
    price_gap: number;
    issue: string;
    impact: string;
    priority: string;
    action: string;
  }>;
  stock_status: {
    total_products: number;
    in_stock: ApiStatusCount;
    out_of_stock: ApiStatusCount;
    low_stock: ApiStatusCount;
    unknown: ApiStatusCount;
  };
  monitoring_status: {
    total_products: number;
    active: ApiStatusCount;
    paused: ApiStatusCount;
    inactive: ApiStatusCount;
  };
  price_change_summary: {
    price_decreased: ApiStatusCount;
    price_increased: ApiStatusCount;
    no_change: ApiStatusCount;
    total_products: number;
  };
  key_business_metrics: Array<{
    title: string;
    value: string;
  }>;
  recent_price_alerts: Array<{
    id: number;
    product_name: string;
    image: string;
    platform: string;
    alert_type: string;
    severity: string;
    price_change: {
      amount: number;
      percentage: number;
    };
    created_at: string;
  }>;
  recent_monitoring_updates: Array<{
    id: number;
    product_name: string;
    image: string;
    category: string;
    platform: string;
    status: string;
    updated_at: string;
  }>;
}

export interface MappedAdminDashboard {
  filters: DashboardFilters;
  quickStats: QuickStat[];
  kpiStats: KpiStat[];
  platformCoverage: PlatformCoverageRow[];
  topCategories: CategoryBarItem[];
  productsRequiringAction: ActionProduct[];
  stockStatus: DonutSlice[];
  stockTotal: number;
  monitoringStatus: DonutSlice[];
  monitoringTotal: number;
  priceChangeMetrics: PriceChangeMetric[];
  keyBusinessMetrics: BusinessMetric[];
  recentPriceAlerts: PriceAlert[];
  recentMonitoringUpdates: MonitoringUpdate[];
  platformNote: string;
}
