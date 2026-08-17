"use client";

import { Box, Chip, Stack, Typography } from "@mui/material";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { ValidationAlert } from "@/types/productComparison";

const severityStyles = {
  High: { bgcolor: "#FDECEC", color: textColors.danger },
  Medium: { bgcolor: "#FFF4E5", color: textColors.warning },
  Low: { bgcolor: "#FFF8E7", color: "#C9A227" },
  Info: { bgcolor: "#EEF3FD", color: textColors.link },
} as const;

const ValidationAlerts = ({ alerts }: { alerts: ValidationAlert[] }) => {
  return (
    <ProductDashboardCard title="Data Validation & Scraping Alerts">
      <Stack spacing={1.25}>
        {alerts.map((alert) => (
          <Box
            key={alert.id}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.25,
              py: 1,
              borderBottom: "1px solid #EEF1F6",
              "&:last-child": { borderBottom: "none" },
            }}
          >
            <Chip
              label={alert.severity}
              size="small"
              sx={{
                ...severityStyles[alert.severity],
                fontWeight: 700,
                minWidth: 64,
              }}
            />
            <Typography
              sx={{
                fontSize: "0.8125rem",
                color: textColors.body,
                lineHeight: 1.45,
                pt: 0.15,
              }}
            >
              {alert.message}
            </Typography>
          </Box>
        ))}
      </Stack>
    </ProductDashboardCard>
  );
};

export default ValidationAlerts;
