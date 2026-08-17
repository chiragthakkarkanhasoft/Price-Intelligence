"use client";

import { textColors } from "@/theme/colors";
import { Box, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/ui/DashboardCard";
import type { BusinessMetric } from "@/types/dashboard";

interface KeyBusinessMetricsProps {
  metrics: BusinessMetric[];
}

const KeyBusinessMetrics = ({ metrics }: KeyBusinessMetricsProps) => {
  return (
    <DashboardCard title="Key Business Metrics">
      <Stack spacing={2} sx={{ pt: 0.5 }}>
        {metrics.map((metric) => (
          <Box
            key={metric.id}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                color: textColors.link,
                minWidth: 72,
                lineHeight: 1.3,
              }}
            >
              {metric.value}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.8125rem",
                color: textColors.body,
                lineHeight: 1.4,
                pt: 0.15,
              }}
            >
              {metric.label}
            </Typography>
          </Box>
        ))}
      </Stack>
    </DashboardCard>
  );
};

export default KeyBusinessMetrics;
