import type { SvgIconComponent } from "@mui/icons-material";

export type TrendDirection = "up" | "down" | "neutral";

export type PriorityLevel = "High" | "Medium" | "Low";

export type SeverityLevel = "High" | "Medium" | "Low";

export interface NavItem {
  id: string;
  label: string;
  icon: SvgIconComponent;
  path: string;
}

export interface QuickStat {
  label: string;
  value: string | number;
}

export interface SparklinePoint {
  index: number;
  value: number;
}

export interface KpiStat {
  id: string;
  title: string;
  value: string;
  comparisonLabel: string;
  change: number;
  changePrefix?: string;
  direction: TrendDirection;
  color: string;
  iconBg: string;
  icon: SvgIconComponent;
  sparkline: SparklinePoint[];
}

export interface PlatformCoverageRow {
  platform: string;
  productsCaptured: number;
  successfulCaptures: number;
  completeListings: number;
  missingData: number;
  dataHealth: number;
  isTotal?: boolean;
}

export interface CategoryBarItem {
  category: string;
  count: number;
}

export interface ActionProduct {
  id: string;
  name: string;
  image: string;
  issue: string;
  impact: PriorityLevel;
  priority: PriorityLevel;
}

export interface DonutSlice {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export interface PriceChangeMetric {
  id: string;
  label: string;
  value: number;
  percentage?: number;
  color: string;
  bgColor: string;
  icon: SvgIconComponent;
}

export interface BusinessMetric {
  id: string;
  label: string;
  value: string;
}

export interface PriceAlert {
  id: string;
  productName: string;
  productImage: string;
  platform: string;
  alertType: string;
  severity: SeverityLevel;
  priceChange: number;
  priceChangePercent?: number;
  currency: string;
  alertTime: string;
}

export interface MonitoringUpdate {
  id: string;
  productName: string;
  category: string;
  platform: string;
  timestamp: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface DashboardFilters {
  dateRange: string;
  category: string;
  brand: string;
  platform: string;
  lastUpdated: string;
}
