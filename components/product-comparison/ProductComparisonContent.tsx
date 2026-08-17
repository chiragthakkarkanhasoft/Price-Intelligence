"use client";

import { Box, Grid, Alert } from "@mui/material";
import ProductOverviewCard from "@/components/product-comparison/ProductOverviewCard";
import ComparisonKpiCards from "@/components/product-comparison/ComparisonKpiCards";
import PlatformPriceTable from "@/components/product-comparison/PlatformPriceTable";
import PriceComparisonChart from "@/components/product-comparison/PriceComparisonChart";
import SellerOfferComparison from "@/components/product-comparison/SellerOfferComparison";
import MarketplaceTrust from "@/components/product-comparison/MarketplaceTrust";
import AvailabilitySnapshot from "@/components/product-comparison/AvailabilitySnapshot";
import ListingEvidence from "@/components/product-comparison/ListingEvidence";
import ValidationAlerts from "@/components/product-comparison/ValidationAlerts";
import ComparisonFooter from "@/components/product-comparison/ComparisonFooter";
import { useProductComparison } from "@/components/providers/ProductComparisonProvider";

const ProductComparisonContent = () => {
  const { data, error } = useProductComparison();

  if (error || !data) {
    return (
      <Alert severity="error">
        {error ?? "Product comparison data is unavailable. Please try again."}
      </Alert>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <ProductOverviewCard overview={data.overview} />
      <ComparisonKpiCards kpis={data.kpis} />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 7.5 }}>
          <PlatformPriceTable rows={data.platformPriceRows} alert={data.meta.platformAlert} />
        </Grid>
        <Grid size={{ xs: 12, lg: 4.5 }}>
          <PriceComparisonChart items={data.priceBarItems} insight={data.meta.chartInsight} />
        </Grid>
      </Grid>

      <SellerOfferComparison
        groups={data.sellerGroups}
        summary={data.sellerSummaryMetrics}
      />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <MarketplaceTrust rows={data.trustRows} insight={data.meta.trustInsight} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <AvailabilitySnapshot items={data.availabilityItems} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <ListingEvidence rows={data.listingEvidenceRows} />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <ValidationAlerts alerts={data.validationAlerts} />
        </Grid>
      </Grid>

      <ComparisonFooter footer={data.footer} platformLinks={data.platformLinks} />
    </Box>
  );
};

export default ProductComparisonContent;
