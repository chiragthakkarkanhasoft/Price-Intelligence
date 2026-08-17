import type { SvgIconComponent } from "@mui/icons-material";
import type { SeverityLevel } from "@/types/dashboard";

export type MatchStatus = "matched" | "partial" | "unmatched";

export interface RecentlyViewedProduct {
  id: string;
  name: string;
  price: string;
  initials: string;
}

export interface MatchAttribute {
  label: string;
  status: MatchStatus;
}

export interface ProductOverview {
  title: string;
  brand: string;
  capacity: string;
  loadType: string;
  color: string;
  initials: string;
  image?: string;
  matchConfidence: number;
  attributes: MatchAttribute[];
}

export interface ComparisonKpi {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  subtitleColor?: string;
  color: string;
  iconBg: string;
  icon: SvgIconComponent;
}

export interface PlatformPriceRow {
  platform: string;
  sellingPrice: string;
  originalPrice: string;
  originalPriceIssue?: boolean;
  discount: string;
  discountHighlight?: boolean;
  stockStatus: string;
  rating: number;
  reviewsCount: number;
  totalSellers: number;
}

export interface PriceBarItem {
  name: string;
  value: number;
  color: string;
  display: string;
}

export interface SellerOffer {
  name: string;
  price: string;
  rating: string;
  highlighted?: boolean;
}

export interface SellerGroup {
  platform: string;
  sellers: SellerOffer[];
}

export interface SellerSummaryMetric {
  label: string;
  value: string;
}

export interface TrustRow {
  platform: string;
  rating: number;
  reviews: number;
  strength: "Strong" | "Moderate" | "Weak";
}

export interface AvailabilityItem {
  label: string;
  value: string;
  ok: boolean;
}

export interface ListingEvidenceRow {
  attribute: string;
  flipkart: string;
  amazon: string;
  flipkartOk?: boolean;
  amazonOk?: boolean;
}

export interface ValidationAlert {
  id: string;
  severity: SeverityLevel | "Info";
  message: string;
}

export interface ComparisonFooterData {
  summary: string[];
  actions: string[];
}

export interface ProductComparisonMeta {
  lastMonitored: string;
  selectedDate: string;
  platformAlert: string | null;
  chartInsight: string;
  trustInsight: string;
}

export interface MappedProductComparison {
  overview: ProductOverview;
  kpis: ComparisonKpi[];
  platformPriceRows: PlatformPriceRow[];
  priceBarItems: PriceBarItem[];
  sellerGroups: SellerGroup[];
  sellerSummaryMetrics: SellerSummaryMetric[];
  trustRows: TrustRow[];
  availabilityItems: AvailabilityItem[];
  listingEvidenceRows: ListingEvidenceRow[];
  validationAlerts: ValidationAlert[];
  footer: ComparisonFooterData;
  meta: ProductComparisonMeta;
  recentlyViewed: RecentlyViewedProduct[];
  platformLinks: Array<{ platform: string; url: string }>;
}
