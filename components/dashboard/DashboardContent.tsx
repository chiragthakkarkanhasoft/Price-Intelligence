"use client";

import { textColors } from "@/theme/colors";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import KpiCards from "@/components/dashboard/KpiCards";
import PlatformCoverageTable from "@/components/dashboard/PlatformCoverageTable";
import TopCategoriesChart from "@/components/dashboard/TopCategoriesChart";
import ProductsRequiringAction from "@/components/dashboard/ProductsRequiringAction";
import DonutStatusChart from "@/components/dashboard/DonutStatusChart";
import PriceChangeSummary from "@/components/dashboard/PriceChangeSummary";
import KeyBusinessMetrics from "@/components/dashboard/KeyBusinessMetrics";
import RecentPriceAlerts from "@/components/dashboard/RecentPriceAlerts";
import RecentMonitoringUpdate from "@/components/dashboard/RecentMonitoringUpdate";
import { useDashboardData } from "@/components/providers/DashboardDataProvider";

const DashboardContent = () => {
  const { data, error } = useDashboardData();

  if (error || !data) {
    return (
      <Alert severity="error">
        {error ?? "Dashboard data is unavailable. Please try again."}
      </Alert>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <KpiCards stats={data.kpiStats} />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 5 }}>
          <PlatformCoverageTable rows={data.platformCoverage} />
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 3.5 }}>
          <TopCategoriesChart categories={data.topCategories} />
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 3.5 }}>
          <ProductsRequiringAction products={data.productsRequiringAction} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <DonutStatusChart
            title="Stock Status Overview"
            data={data.stockStatus}
            centerValue={data.stockTotal.toLocaleString("en-IN")}
            centerLabel="Products"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <DonutStatusChart
            title="Products by Monitoring Status"
            data={data.monitoringStatus}
            centerValue={data.monitoringTotal.toLocaleString("en-IN")}
            centerLabel="Products"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <PriceChangeSummary metrics={data.priceChangeMetrics} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <KeyBusinessMetrics metrics={data.keyBusinessMetrics} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <RecentPriceAlerts alerts={data.recentPriceAlerts} />
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <RecentMonitoringUpdate updates={data.recentMonitoringUpdates} />
        </Grid>
      </Grid>

      {data.platformNote && (
        <Typography sx={{ fontSize: "0.6875rem", color: textColors.subtle, mt: 0.5 }}>
          Note: {data.platformNote}
        </Typography>
      )}
    </Box>
  );
};

export default DashboardContent;
