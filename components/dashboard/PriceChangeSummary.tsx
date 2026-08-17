"use client";

import { textColors } from "@/theme/colors";
import { Box, Grid, Typography } from "@mui/material";
import DashboardCard from "@/components/ui/DashboardCard";
import type { PriceChangeMetric } from "@/types/dashboard";

interface PriceChangeSummaryProps {
  metrics: PriceChangeMetric[];
}

const PriceChangeSummary = ({ metrics }: PriceChangeSummaryProps) => {
  return (
    <DashboardCard title="Price Change Summary">
      <Grid container spacing={1.5}>
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Grid key={metric.id} size={6}>
              <Box
                sx={{
                  bgcolor: metric.bgColor,
                  borderRadius: 2,
                  p: 1.5,
                  height: "100%",
                  minHeight: 96,
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "8px",
                    bgcolor: "#fff",
                    color: metric.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1,
                    boxShadow: "0 1px 2px rgba(15,23,42,0.06)",
                  }}
                >
                  <Icon sx={{ fontSize: 18 }} />
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: textColors.secondary,
                    fontWeight: 500,
                    mb: 0.25,
                  }}
                >
                  {metric.label}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75 }}>
                  <Typography
                    sx={{
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: textColors.heading,
                      lineHeight: 1.2,
                    }}
                  >
                    {metric.value}
                  </Typography>
                  {typeof metric.percentage === "number" && (
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: metric.color,
                      }}
                    >
                      {metric.percentage}%
                    </Typography>
                  )}
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </DashboardCard>
  );
};

export default PriceChangeSummary;
