import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import BalanceOutlinedIcon from "@mui/icons-material/BalanceOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import { getInitials } from "@/lib/formatters";
import type { ApiProductPlatform, ApiProductResponse } from "@/types/productApi";
import type {
  ListingEvidenceRow,
  MappedProductComparison,
  MatchStatus,
  ValidationAlert,
} from "@/types/productComparison";

const BAR_COLORS = ["#0F9D58", "#3B6FE8", "#E67A00", "#6C5CE7"];

const parseRupees = (value: string | number): number => {
  if (typeof value === "number") return value;
  const parsed = Number(String(value).replace(/[₹,\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatRupees = (value: number): string => `₹${value.toLocaleString("en-IN")}`;

const parsePercent = (value: string): number => {
  const parsed = Number(String(value).replace(/%/g, "").trim());
  return Number.isFinite(parsed) ? parsed : 0;
};

const includesIgnoreCase = (haystack: string, needle: string): boolean => {
  if (!needle || needle.toUpperCase() === "N/A") return false;
  return haystack.toLowerCase().includes(needle.toLowerCase());
};

const findPlatform = (
  platforms: ApiProductPlatform[],
  name: string,
): ApiProductPlatform | undefined =>
  platforms.find((platform) => platform.platform_name.toLowerCase() === name.toLowerCase());

const getReviewStrength = (reviews: number): "Strong" | "Moderate" | "Weak" => {
  if (reviews >= 1000) return "Strong";
  if (reviews >= 400) return "Moderate";
  return "Weak";
};

const attributeStatus = (
  platforms: ApiProductPlatform[],
  token: string,
): MatchStatus => {
  if (!token || token.toUpperCase() === "N/A") return "unmatched";
  const matches = platforms.filter((platform) => includesIgnoreCase(platform.title, token));
  if (matches.length === platforms.length && platforms.length > 0) return "matched";
  if (matches.length > 0) return "partial";
  return "unmatched";
};

const listingValue = (platform: ApiProductPlatform | undefined, token: string): string => {
  if (!platform) return "—";
  return includesIgnoreCase(platform.title, token) ? `Yes (${token})` : "No";
};

export const mapProductComparison = (
  payload: ApiProductResponse,
): MappedProductComparison => {
  const { product, market_assessment: market, platforms } = payload;
  const flipkart = findPlatform(platforms, "Flipkart");
  const amazon = findPlatform(platforms, "Amazon");

  const sellingPrices = platforms.map((platform) => ({
    platform: platform.platform_name,
    value: parseRupees(platform.selling_price),
    display: platform.selling_price,
    discount: platform.discount_percentage,
  }));

  const cheapestListed = [...sellingPrices].sort((a, b) => a.value - b.value)[0];
  const amazonListed = sellingPrices.find((item) => item.platform.toLowerCase() === "amazon");

  const allSellers = platforms.flatMap((platform) =>
    platform.sellers.map((seller) => ({
      ...seller,
      platform: platform.platform_name,
    })),
  );

  const sellerPrices = allSellers.map((seller) => seller.price);
  const lowestSellerPrice = sellerPrices.length ? Math.min(...sellerPrices) : 0;
  const highestSellerPrice = sellerPrices.length ? Math.max(...sellerPrices) : 0;
  const lowestSeller = allSellers.find((seller) => seller.price === lowestSellerPrice);
  const sellersWithoutRating = allSellers.filter(
    (seller) => !seller.rating || seller.rating.toUpperCase() === "N/A",
  ).length;

  const unavailableCount = platforms.filter(
    (platform) => platform.stock_status.toLowerCase() !== "in stock",
  ).length;

  const loadType = includesIgnoreCase(product.name, "front load")
    ? "Front Load"
    : includesIgnoreCase(product.name, "top load")
      ? "Top Load"
      : "—";

  const brand = product.name.split(" ")[0] || "—";
  const title = flipkart?.title || amazon?.title || product.name;
  const matchConfidence = parsePercent(market.match_confidence);

  const originalIssues = platforms.filter((platform) => {
    const original = parseRupees(platform.original_price);
    const selling = parseRupees(platform.selling_price);
    return original > 0 && original < selling;
  });

  const platformAlert = originalIssues.length
    ? `${originalIssues[0].platform_name} original price appears to be lower than selling price. Please verify.`
    : null;

  const chartInsight = `${market.cheaper_on} listed price is ${formatRupees(market.price_gap_rupees)} (${market.price_variance_percentage}%) below the other platform.${
    lowestSeller
      ? ` Lowest seller offer is ${formatRupees(lowestSeller.price)} from ${lowestSeller.seller_name} (${lowestSeller.platform}).`
      : ""
  }`;

  const trustRows = platforms.map((platform) => ({
    platform: platform.platform_name,
    rating: platform.rating,
    reviews: platform.reviews_count,
    strength: getReviewStrength(platform.reviews_count),
  }));

  const leadingTrust = [...trustRows].sort((a, b) => b.reviews - a.reviews)[0];
  const laggingTrust = [...trustRows].sort((a, b) => a.reviews - b.reviews)[0];
  const reviewDiff =
    leadingTrust && laggingTrust ? leadingTrust.reviews - laggingTrust.reviews : 0;
  const trustInsight =
    leadingTrust && laggingTrust && leadingTrust.platform !== laggingTrust.platform
      ? `${leadingTrust.platform} has a ${leadingTrust.rating > laggingTrust.rating ? "slightly higher rating and " : ""}${reviewDiff.toLocaleString("en-IN")} more reviews, indicating stronger marketplace trust.`
      : "Marketplace trust signals are similar across platforms.";

  const validationAlerts: ValidationAlert[] = [];
  originalIssues.forEach((platform, index) => {
    validationAlerts.push({
      id: `original-${index}`,
      severity: "High",
      message: `${platform.platform_name} original price (${platform.original_price}) is lower than selling price (${platform.selling_price}). Selling price cannot be validated against MRP.`,
    });
  });

  if (lowestSeller && cheapestListed) {
    const gap = cheapestListed.value - lowestSeller.price;
    if (gap > 0) {
      const pct = ((gap / cheapestListed.value) * 100).toFixed(2);
      validationAlerts.push({
        id: "lowest-seller",
        severity: "Medium",
        message: `Lowest ${lowestSeller.platform} seller offer (${formatRupees(lowestSeller.price)}) is ${pct}% below listed price. Verify seller authenticity.`,
      });
    }
  }

  if (product.color) {
    const colorMatches = platforms.filter((platform) =>
      includesIgnoreCase(platform.title, product.color),
    );
    if (colorMatches.length !== platforms.length) {
      validationAlerts.push({
        id: "color",
        severity: "Low",
        message: `Color attribute is not consistently present in all platform titles (${product.color}).`,
      });
    }
  }

  if (flipkart && amazon && flipkart.reviews_count !== amazon.reviews_count) {
    validationAlerts.push({
      id: "reviews",
      severity: "Info",
      message: `${flipkart.platform_name} review count is ${Math.abs(flipkart.reviews_count - amazon.reviews_count).toLocaleString("en-IN")} ${flipkart.reviews_count > amazon.reviews_count ? "higher" : "lower"} than ${amazon.platform_name}.`,
    });
  }

  const listingEvidenceRows: ListingEvidenceRow[] = [
    {
      attribute: "Images Captured",
      flipkart: String(flipkart?.all_images.length ?? 0),
      amazon: String(amazon?.all_images.length ?? 0),
      flipkartOk: (flipkart?.all_images.length ?? 0) > 0,
      amazonOk: (amazon?.all_images.length ?? 0) > 0,
    },
    {
      attribute: "Capacity in Title",
      flipkart: listingValue(flipkart, product.storage),
      amazon: listingValue(amazon, product.storage),
      flipkartOk: Boolean(flipkart && includesIgnoreCase(flipkart.title, product.storage)),
      amazonOk: Boolean(amazon && includesIgnoreCase(amazon.title, product.storage)),
    },
    {
      attribute: "Color Mention",
      flipkart: listingValue(flipkart, product.color),
      amazon: listingValue(amazon, product.color),
      flipkartOk: Boolean(flipkart && includesIgnoreCase(flipkart.title, product.color)),
      amazonOk: Boolean(amazon && includesIgnoreCase(amazon.title, product.color)),
    },
    {
      attribute: "Load Type in Title",
      flipkart: listingValue(flipkart, loadType),
      amazon: listingValue(amazon, loadType),
      flipkartOk: Boolean(flipkart && includesIgnoreCase(flipkart.title, loadType)),
      amazonOk: Boolean(amazon && includesIgnoreCase(amazon.title, loadType)),
    },
    {
      attribute: "Brand in Title",
      flipkart: listingValue(flipkart, brand),
      amazon: listingValue(amazon, brand),
      flipkartOk: Boolean(flipkart && includesIgnoreCase(flipkart.title, brand)),
      amazonOk: Boolean(amazon && includesIgnoreCase(amazon.title, brand)),
    },
  ];

  const higherRated = [...platforms].sort((a, b) => b.rating - a.rating)[0];
  const moreReviews = [...platforms].sort((a, b) => b.reviews_count - a.reviews_count)[0];

  return {
    overview: {
      title,
      brand,
      capacity: product.storage,
      loadType,
      color: product.color,
      initials: getInitials(product.name),
      image: flipkart?.main_image || amazon?.main_image,
      matchConfidence,
      attributes: [
        { label: "Brand", status: attributeStatus(platforms, brand) },
        { label: "Capacity", status: attributeStatus(platforms, product.storage) },
        { label: "Load Type", status: attributeStatus(platforms, loadType) },
        { label: "Color", status: attributeStatus(platforms, product.color) },
      ],
    },
    kpis: [
      {
        id: "best-platform",
        title: "Best Platform Price (Listed Price)",
        value: cheapestListed?.display ?? "—",
        subtitle: cheapestListed?.platform ?? "—",
        color: "#3B6FE8",
        iconBg: "#EEF3FD",
        icon: LinkOutlinedIcon,
      },
      {
        id: "lowest-seller",
        title: "Lowest Seller Offer (All Platforms)",
        value: lowestSeller ? formatRupees(lowestSeller.price) : "—",
        subtitle: lowestSeller
          ? `${lowestSeller.seller_name} (${lowestSeller.platform})`
          : "—",
        color: "#0F9D58",
        iconBg: "#E8F8EF",
        icon: VerifiedUserOutlinedIcon,
      },
      {
        id: "amazon-listed",
        title: "Amazon Listed Price",
        value: amazonListed?.display ?? "—",
        subtitle: amazonListed ? `${amazonListed.discount} Discount` : "—",
        subtitleColor:
          amazonListed && parsePercent(amazonListed.discount) > 0 ? "#E53935" : undefined,
        color: "#E67A00",
        iconBg: "#FFF4E5",
        icon: StorefrontOutlinedIcon,
      },
      {
        id: "price-gap",
        title: "Platform Price Gap",
        value: formatRupees(market.price_gap_rupees),
        subtitle: `${market.price_variance_percentage}% Cheaper on ${market.cheaper_on}`,
        subtitleColor: "#0F9D58",
        color: "#6C5CE7",
        iconBg: "#F3F0FF",
        icon: LocalOfferOutlinedIcon,
      },
      {
        id: "seller-spread",
        title: "Seller Price Spread (All Platforms)",
        value: formatRupees(highestSellerPrice - lowestSellerPrice),
        subtitle: `Lowest: ${formatRupees(lowestSellerPrice)} · Highest: ${formatRupees(highestSellerPrice)}`,
        color: "#3B6FE8",
        iconBg: "#EEF3FD",
        icon: BalanceOutlinedIcon,
      },
      {
        id: "market-position",
        title: "Market Position",
        value: `${market.cheaper_on} Leads`,
        subtitle:
          higherRated && moreReviews
            ? `Lower Price${higherRated.platform_name === market.cheaper_on ? ", Higher Rating" : ""}${moreReviews.platform_name === market.cheaper_on ? " & More Reviews" : ""}`
            : "Based on listed price",
        subtitleColor: "#3B6FE8",
        color: "#E6A817",
        iconBg: "#FFF8E7",
        icon: EmojiEventsOutlinedIcon,
      },
    ],
    platformPriceRows: platforms.map((platform) => {
      const original = parseRupees(platform.original_price);
      const selling = parseRupees(platform.selling_price);
      const discountValue = parsePercent(platform.discount_percentage);
      return {
        platform: platform.platform_name,
        sellingPrice: platform.selling_price,
        originalPrice: platform.original_price,
        originalPriceIssue: original > 0 && original < selling,
        discount: platform.discount_percentage,
        discountHighlight: discountValue > 0,
        stockStatus: platform.stock_status,
        rating: platform.rating,
        reviewsCount: platform.reviews_count,
        totalSellers: platform.sellers.length,
      };
    }),
    priceBarItems: [
      ...(lowestSeller
        ? [
            {
              name: "Lowest Seller Offer",
              value: lowestSeller.price,
              color: BAR_COLORS[0],
              display: formatRupees(lowestSeller.price),
            },
          ]
        : []),
      ...platforms.map((platform, index) => ({
        name: `${platform.platform_name} Listed Price`,
        value: parseRupees(platform.selling_price),
        color: BAR_COLORS[(index + 1) % BAR_COLORS.length],
        display: platform.selling_price,
      })),
    ],
    sellerGroups: platforms.map((platform) => ({
      platform: platform.platform_name,
      sellers: platform.sellers.map((seller) => ({
        name: seller.seller_name,
        price: formatRupees(seller.price),
        rating: seller.rating,
        highlighted: seller.price === lowestSellerPrice,
      })),
    })),
    sellerSummaryMetrics: [
      { label: "Total Sellers Captured", value: String(allSellers.length) },
      { label: "Lowest Seller Offer", value: formatRupees(lowestSellerPrice) },
      { label: "Highest Seller Offer", value: formatRupees(highestSellerPrice) },
      {
        label: "Seller Price Spread",
        value: formatRupees(highestSellerPrice - lowestSellerPrice),
      },
      { label: "Sellers Without Rating", value: String(sellersWithoutRating) },
    ],
    trustRows,
    availabilityItems: [
      ...platforms.map((platform) => ({
        label: `${platform.platform_name} Stock`,
        value: platform.stock_status,
        ok: platform.stock_status.toLowerCase() === "in stock",
      })),
      {
        label: "Total Sellers Captured",
        value: String(allSellers.length),
        ok: allSellers.length > 0,
      },
      {
        label: "Platforms Unavailable",
        value: String(unavailableCount),
        ok: unavailableCount === 0,
      },
    ],
    listingEvidenceRows,
    validationAlerts,
    footer: {
      summary: [
        cheapestListed
          ? `${cheapestListed.platform} currently leads with a lower listed price (${cheapestListed.display}${amazonListed ? ` vs ${amazonListed.display}` : ""}).`
          : "Listed prices are available across tracked platforms.",
        lowestSeller
          ? `Best overall seller offer is on ${lowestSeller.platform} at ${formatRupees(lowestSeller.price)} from ${lowestSeller.seller_name}.`
          : "Seller offers were not captured.",
        leadingTrust
          ? `${leadingTrust.platform} has stronger marketplace trust signals (${leadingTrust.rating} rating, ${leadingTrust.reviews.toLocaleString("en-IN")} reviews).`
          : "Marketplace trust signals are limited.",
        originalIssues.length
          ? `${originalIssues[0].platform_name} original/MRP data requires validation before discount analysis.`
          : "Original price data appears consistent with selling prices.",
      ],
      actions: [
        originalIssues.length
          ? `Validate ${originalIssues[0].platform_name} original price / MRP scrape`
          : "Re-check listed prices on next scrape",
        lowestSeller
          ? `Review ${lowestSeller.seller_name} offer authenticity`
          : "Capture additional seller offers",
        amazonListed
          ? `Create price alert for Amazon drop below ${cheapestListed?.display ?? amazonListed.display}`
          : "Create a price alert for this product",
        "Compare image & title completeness weekly",
        product.color ? `Flag color mismatch for catalog enrichment (${product.color})` : "Review catalog attributes",
        "Monitor seller price spread across platforms",
      ],
    },
    meta: {
      lastMonitored: "Live listing data",
      selectedDate: "Current snapshot",
      platformAlert,
      chartInsight,
      trustInsight,
    },
    recentlyViewed: [
      {
        id: "current",
        name: product.name,
        price: cheapestListed?.display ?? "—",
        initials: getInitials(product.name),
      },
    ],
    platformLinks: platforms.map((platform) => ({
      platform: platform.platform_name,
      url: platform.tracked_url,
    })),
  };
};
