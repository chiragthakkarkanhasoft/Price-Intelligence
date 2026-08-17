"use client";

import {
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import SouthRoundedIcon from "@mui/icons-material/SouthRounded";
import NorthRoundedIcon from "@mui/icons-material/NorthRounded";
import BalanceOutlinedIcon from "@mui/icons-material/BalanceOutlined";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import type { SvgIconComponent } from "@mui/icons-material";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type {
  SellerGroup,
  SellerOffer,
  SellerSummaryMetric,
} from "@/types/productComparison";

const summaryStyles: Record<
  string,
  { icon: SvgIconComponent; color: string; bg: string }
> = {
  "Total Sellers Captured": {
    icon: GroupsOutlinedIcon,
    color: "#0d0da8",
    bg: "#EEF0FF",
  },
  "Lowest Seller Offer": {
    icon: SouthRoundedIcon,
    color: "#0F9D58",
    bg: "#E8F8EF",
  },
  "Highest Seller Offer": {
    icon: NorthRoundedIcon,
    color: "#E67A00",
    bg: "#FFF4E5",
  },
  "Seller Price Spread": {
    icon: BalanceOutlinedIcon,
    color: "#3B6FE8",
    bg: "#EEF3FD",
  },
  "Sellers Without Rating": {
    icon: StarBorderRoundedIcon,
    color: "#6C5CE7",
    bg: "#F3F0FF",
  },
};

const SellerTable = ({
  title,
  rows,
}: {
  title: string;
  rows: SellerOffer[];
}) => (
  <Box>
    <Typography
      sx={{
        fontSize: "0.8125rem",
        fontWeight: 600,
        color: textColors.productTitle,
        mb: 1,
        px: 0.5,
      }}
    >
      {title}
    </Typography>
    <TableContainer>
      <Table size="small" aria-label={title}>
        <TableHead>
          <TableRow>
            <TableCell>Seller Name</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">Seller Rating</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{
                bgcolor: row.highlighted ? "#F3F0FF" : "transparent",
              }}
            >
              <TableCell>
                <Typography
                  sx={{
                    fontSize: "0.8125rem",
                    fontWeight: row.highlighted ? 600 : 500,
                    color: textColors.primary,
                  }}
                >
                  {row.name}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography
                  sx={{
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    color: textColors.primary,
                  }}
                >
                  {row.price}
                </Typography>
              </TableCell>
              <TableCell align="right">{row.rating}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Box>
);

interface SellerOfferComparisonProps {
  groups: SellerGroup[];
  summary: SellerSummaryMetric[];
}

const SellerOfferComparison = ({ groups, summary }: SellerOfferComparisonProps) => {
  return (
    <ProductDashboardCard title="Seller Offer Comparison" contentSx={{ px: 1 }}>
      <Grid container spacing={2}>
        {groups.map((group) => (
          <Grid key={group.platform} size={{ xs: 12, md: 6 }}>
            <SellerTable
              title={`${group.platform} Sellers (${group.sellers.length})`}
              rows={group.sellers}
            />
          </Grid>
        ))}
      </Grid>

      <Box
        sx={{
          mt: 2.5,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(5, 1fr)",
          },
          gap: 1.5,
        }}
      >
        {summary.map((metric) => {
          const style = summaryStyles[metric.label] ?? {
            icon: GroupsOutlinedIcon,
            color: "#0d0da8",
            bg: "#EEF0FF",
          };
          const Icon = style.icon;

          return (
            <Box
              key={metric.label}
              sx={{
                position: "relative",
                overflow: "hidden",
                bgcolor: "#FFFFFF",
                borderRadius: 2,
                px: 1.75,
                py: 1.75,
                border: "1px solid #E8ECF4",
                boxShadow: "0 1px 2px rgba(13, 13, 168, 0.04)",
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
                minHeight: 108,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  bgcolor: style.color,
                },
              }}
            >
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "8px",
                  bgcolor: style.bg,
                  color: style.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.6875rem",
                    color: textColors.secondary,
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    mb: 0.5,
                    lineHeight: 1.3,
                  }}
                >
                  {metric.label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: textColors.productTitle,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {metric.value}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </ProductDashboardCard>
  );
};

export default SellerOfferComparison;
