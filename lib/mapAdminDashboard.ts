import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import DragHandleRoundedIcon from "@mui/icons-material/DragHandleRounded";
import WidgetsOutlinedIcon from "@mui/icons-material/WidgetsOutlined";
import type {
  ApiAdminDashboardResponse,
  ApiMetricBlock,
  MappedAdminDashboard,
} from "@/types/adminDashboard";
import type {
  PriorityLevel,
  SeverityLevel,
  TrendDirection,
} from "@/types/dashboard";

const formatNumber = (value: number): string => value.toLocaleString("en-IN");

const formatDisplayDate = (isoDate: string): string => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
};

const formatDateTime = (isoDate: string): string => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
};

const toSparkline = (values: number[]) =>
  values.map((value, index) => ({ index, value }));

const toPriority = (value: string): PriorityLevel => {
  if (value === "High" || value === "Medium" || value === "Low") return value;
  return "Medium";
};

const toSeverity = (value: string): SeverityLevel => {
  if (value === "High" || value === "Medium" || value === "Low") return value;
  return "Medium";
};

const toTrend = (value: ApiMetricBlock["trend"]): TrendDirection => value;

const changePrefix = (trend: TrendDirection): string => {
  if (trend === "up") return "+";
  if (trend === "down") return "-";
  return "";
};

const mapKpi = (
  id: string,
  title: string,
  metric: ApiMetricBlock,
  color: string,
  iconBg: string,
  icon: MappedAdminDashboard["kpiStats"][number]["icon"],
): MappedAdminDashboard["kpiStats"][number] => ({
  id,
  title,
  value: formatNumber(metric.count),
  comparisonLabel: "vs last 7 days",
  change: metric.change,
  changePrefix: changePrefix(toTrend(metric.trend)),
  direction: toTrend(metric.trend),
  color,
  iconBg,
  icon,
  sparkline: toSparkline(metric.graph),
});

export const mapAdminDashboard = (
  payload: ApiAdminDashboardResponse,
): MappedAdminDashboard => {
  const { overview, filters } = payload;

  const dateRange = `${formatDisplayDate(filters.date_range.from)} - ${formatDisplayDate(filters.date_range.to)}`;

  const platformNote = payload.platform_coverage
    .map((row) => `Platform ${row.platform_id} - ${row.platform}`)
    .join(" | ");

  return {
    filters: {
      dateRange,
      category: filters.selected_category,
      brand: filters.selected_brand,
      platform: filters.selected_platform,
      lastUpdated: formatDateTime(payload.timestamp),
    },
    quickStats: [
      { label: "Total Categories", value: overview.total_categories_monitored.count },
      { label: "Platforms Tracked", value: overview.platforms_tracked.count },
      { label: "Sellers Captured", value: formatNumber(overview.total_sellers_captured.count) },
      { label: "Monitored Products", value: formatNumber(overview.total_products_monitored.count) },
      { label: "Price Alerts", value: overview.price_alerts.count },
      { label: "Need Action", value: overview.products_require_action.count },
    ],
    kpiStats: [
      mapKpi(
        "products",
        "Total Products Monitored",
        overview.total_products_monitored,
        "#6C5CE7",
        "#F3F0FF",
        Inventory2OutlinedIcon,
      ),
      mapKpi(
        "categories",
        "Total Categories Monitored",
        overview.total_categories_monitored,
        "#3B82F6",
        "#EFF6FF",
        CategoryOutlinedIcon,
      ),
      mapKpi(
        "platforms",
        "Platforms Tracked",
        overview.platforms_tracked,
        "#22C55E",
        "#ECFDF5",
        HubOutlinedIcon,
      ),
      mapKpi(
        "sellers",
        "Total Sellers Captured",
        overview.total_sellers_captured,
        "#F59E0B",
        "#FFF7ED",
        StorefrontOutlinedIcon,
      ),
      mapKpi(
        "alerts",
        "Price Alerts",
        overview.price_alerts,
        "#EF4444",
        "#FEF2F2",
        NotificationsActiveOutlinedIcon,
      ),
      mapKpi(
        "action",
        "Products Requiring Action",
        overview.products_require_action,
        "#6366F1",
        "#EEF2FF",
        WarningAmberOutlinedIcon,
      ),
    ],
    platformCoverage: [
      ...payload.platform_coverage.map((row) => ({
        platform: row.platform,
        productsCaptured: row.products_captured,
        successfulCaptures: row.successful_captures,
        completeListings: row.complete_listings,
        missingData: row.missing_data,
        dataHealth: row.data_health,
      })),
      {
        platform: "Total",
        productsCaptured: payload.platform_coverage_summary.products_captured,
        successfulCaptures: payload.platform_coverage_summary.successful_captures,
        completeListings: payload.platform_coverage_summary.complete_listings,
        missingData: payload.platform_coverage_summary.missing_data,
        dataHealth: payload.platform_coverage_summary.average_data_health,
        isTotal: true,
      },
    ],
    topCategories: payload.top_categories.map((item) => ({
      category: item.category,
      count: item.product_count,
    })),
    productsRequiringAction: payload.products_requiring_action.map((item) => ({
      id: String(item.id),
      name: item.product_name,
      image: item.image,
      issue: item.issue,
      impact: toPriority(item.impact),
      priority: toPriority(item.priority),
    })),
    stockStatus: [
      {
        name: "In Stock",
        value: payload.stock_status.in_stock.count,
        color: "#0F9D58",
        percentage: payload.stock_status.in_stock.percentage,
      },
      {
        name: "Out of Stock",
        value: payload.stock_status.out_of_stock.count,
        color: "#E67A00",
        percentage: payload.stock_status.out_of_stock.percentage,
      },
      {
        name: "Low Stock",
        value: payload.stock_status.low_stock.count,
        color: "#E53935",
        percentage: payload.stock_status.low_stock.percentage,
      },
      {
        name: "Unknown",
        value: payload.stock_status.unknown.count,
        color: "#9494B0",
        percentage: payload.stock_status.unknown.percentage,
      },
    ],
    stockTotal: payload.stock_status.total_products,
    monitoringStatus: [
      {
        name: "Active",
        value: payload.monitoring_status.active.count,
        color: "#0F9D58",
        percentage: payload.monitoring_status.active.percentage,
      },
      {
        name: "Paused",
        value: payload.monitoring_status.paused.count,
        color: "#E67A00",
        percentage: payload.monitoring_status.paused.percentage,
      },
      {
        name: "Inactive",
        value: payload.monitoring_status.inactive.count,
        color: "#E53935",
        percentage: payload.monitoring_status.inactive.percentage,
      },
    ],
    monitoringTotal: payload.monitoring_status.total_products,
    priceChangeMetrics: [
      {
        id: "decreased",
        label: "Price Decreased",
        value: payload.price_change_summary.price_decreased.count,
        percentage: payload.price_change_summary.price_decreased.percentage,
        color: "#0F9D58",
        bgColor: "#E8F8EF",
        icon: ArrowDownwardRoundedIcon,
      },
      {
        id: "increased",
        label: "Price Increased",
        value: payload.price_change_summary.price_increased.count,
        percentage: payload.price_change_summary.price_increased.percentage,
        color: "#E53935",
        bgColor: "#FDECEC",
        icon: ArrowUpwardRoundedIcon,
      },
      {
        id: "no-change",
        label: "No Change",
        value: payload.price_change_summary.no_change.count,
        percentage: payload.price_change_summary.no_change.percentage,
        color: "#6C5CE7",
        bgColor: "#F3F0FF",
        icon: DragHandleRoundedIcon,
      },
      {
        id: "total",
        label: "Total Products",
        value: payload.price_change_summary.total_products,
        color: "#3B6FE8",
        bgColor: "#EEF3FD",
        icon: WidgetsOutlinedIcon,
      },
    ],
    keyBusinessMetrics: payload.key_business_metrics.map((metric, index) => ({
      id: String(index + 1),
      label: metric.title,
      value: metric.value,
    })),
    recentPriceAlerts: payload.recent_price_alerts.map((alert) => ({
      id: String(alert.id),
      productName: alert.product_name,
      productImage: alert.image,
      platform: alert.platform,
      alertType: alert.alert_type,
      severity: toSeverity(alert.severity),
      priceChange: alert.price_change.amount,
      priceChangePercent: alert.price_change.percentage,
      currency: "₹",
      alertTime: formatDateTime(alert.created_at),
    })),
    recentMonitoringUpdates: payload.recent_monitoring_updates.map((update) => ({
      id: String(update.id),
      productName: update.product_name,
      category: update.category,
      platform: update.platform,
      timestamp: formatDateTime(update.updated_at),
    })),
    platformNote,
  };
};
