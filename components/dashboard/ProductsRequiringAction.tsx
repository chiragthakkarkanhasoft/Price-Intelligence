"use client";

import { textColors } from "@/theme/colors";
import {
  Avatar,
  Box,
  Chip,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/ui/DashboardCard";
import { getInitials, isRemoteImage } from "@/lib/formatters";
import type { ActionProduct, PriorityLevel } from "@/types/dashboard";

const getPriorityStyles = (level: PriorityLevel) => {
  if (level === "High") {
    return { bgcolor: "#FDECEC", color: textColors.danger };
  }
  if (level === "Medium") {
    return { bgcolor: "#FFF4E5", color: textColors.warning };
  }
  return { bgcolor: "#E8F8EF", color: textColors.success };
};

const columnHeaderSx = {
  fontSize: "0.6875rem",
  fontWeight: 600,
  color: textColors.subtle,
  textTransform: "uppercase" as const,
  letterSpacing: "0.02em",
};

const ProductsRequiringAction = ({
  products,
}: {
  products: ActionProduct[];
}) => {
  return (
    <DashboardCard title="Products Requiring Action">
      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1.3fr) 70px 70px",
          gap: 1,
          mb: 1,
          px: 0.25,
        }}
      >
        <Typography sx={columnHeaderSx}>Product</Typography>
        <Typography sx={columnHeaderSx}>Issue</Typography>
        <Typography sx={{ ...columnHeaderSx, textAlign: "center" }}>
          Impact
        </Typography>
        <Typography sx={{ ...columnHeaderSx, textAlign: "center" }}>
          Priority
        </Typography>
      </Box>

      {products.map((product) => (
        <Box
          key={product.id}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 1.5fr) minmax(0, 1.3fr) 70px 70px",
            },
            gap: 1,
            alignItems: "center",
            py: 1.1,
            borderBottom: "1px solid #EEF1F6",
            "&:last-child": { borderBottom: "none" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
            <Avatar
              src={isRemoteImage(product.image) ? product.image : undefined}
              alt={product.name}
              variant="rounded"
              sx={{
                width: 36,
                height: 36,
                bgcolor: "#E2E8F0",
                color: textColors.secondary,
                fontSize: "0.6875rem",
                fontWeight: 700,
              }}
            >
              {getInitials(product.name)}
            </Avatar>
            <Typography
              sx={{
                fontSize: "0.8125rem",
                fontWeight: 500,
                color: textColors.primary,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {product.name}
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: "0.75rem",
              color: textColors.secondary,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {product.issue}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "center" } }}>
            <Chip
              label={product.impact}
              size="small"
              sx={{ ...getPriorityStyles(product.impact), fontWeight: 600 }}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "center" } }}>
            <Chip
              label={product.priority}
              size="small"
              sx={{ ...getPriorityStyles(product.priority), fontWeight: 600 }}
            />
          </Box>
        </Box>
      ))}
    </DashboardCard>
  );
};

export default ProductsRequiringAction;
