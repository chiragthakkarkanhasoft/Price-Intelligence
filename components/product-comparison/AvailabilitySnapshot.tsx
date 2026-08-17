"use client";

import { Box, Stack, Typography } from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { AvailabilityItem } from "@/types/productComparison";

const AvailabilitySnapshot = ({ items }: { items: AvailabilityItem[] }) => {
  return (
    <ProductDashboardCard title="Availability Snapshot">
      <Stack spacing={1.5}>
        {items.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              py: 0.5,
              borderBottom: "1px solid #EEF1F6",
              "&:last-child": { borderBottom: "none" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CheckCircleRoundedIcon
                sx={{
                  fontSize: 18,
                  color: item.ok ? textColors.success : textColors.danger,
                }}
              />
              <Typography sx={{ fontSize: "0.8125rem", color: textColors.secondary }}>
                {item.label}
              </Typography>
            </Box>
            <Typography
              sx={{ fontSize: "0.8125rem", fontWeight: 700, color: textColors.primary }}
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Stack>
    </ProductDashboardCard>
  );
};

export default AvailabilitySnapshot;
