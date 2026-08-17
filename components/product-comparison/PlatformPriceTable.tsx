"use client";

import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { PlatformPriceRow } from "@/types/productComparison";

const platformColor = (platform: string) =>
  platform.toLowerCase() === "flipkart" ? "#2874F0" : "#FF9900";

interface PlatformPriceTableProps {
  rows: PlatformPriceRow[];
  alert: string | null;
}

const PlatformPriceTable = ({ rows, alert }: PlatformPriceTableProps) => {
  return (
    <ProductDashboardCard title="Platform Price Comparison" contentSx={{ px: 0 }}>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label="Platform price comparison">
          <TableHead>
            <TableRow>
              <TableCell>Platform</TableCell>
              <TableCell align="right">Selling Price</TableCell>
              <TableCell align="right">Original Price</TableCell>
              <TableCell align="right">Discount</TableCell>
              <TableCell align="center">Stock Status</TableCell>
              <TableCell align="center">Rating</TableCell>
              <TableCell align="right">Reviews Count</TableCell>
              <TableCell align="right">Total Sellers</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.platform} hover>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        bgcolor: platformColor(row.platform),
                        color: "#fff",
                        fontSize: "0.625rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {row.platform[0]}
                    </Box>
                    <Typography
                      sx={{ fontSize: "0.8125rem", fontWeight: 600, color: textColors.primary }}
                    >
                      {row.platform}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: textColors.primary }}>
                    {row.sellingPrice}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      color: row.originalPriceIssue ? textColors.danger : textColors.secondary,
                      textDecoration: row.originalPriceIssue ? "none" : "line-through",
                      fontWeight: row.originalPriceIssue ? 600 : 400,
                    }}
                  >
                    {row.originalPrice}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: row.discountHighlight ? textColors.danger : textColors.body,
                    }}
                  >
                    {row.discount}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={row.stockStatus}
                    size="small"
                    sx={{
                      bgcolor:
                        row.stockStatus.toLowerCase() === "in stock"
                          ? "#E8F8EF"
                          : "#FDECEC",
                      color:
                        row.stockStatus.toLowerCase() === "in stock"
                          ? textColors.success
                          : textColors.danger,
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.25,
                      color: textColors.primary,
                      fontWeight: 600,
                      fontSize: "0.8125rem",
                    }}
                  >
                    <StarRoundedIcon sx={{ fontSize: 16, color: "#F5B301" }} />
                    {row.rating}
                  </Box>
                </TableCell>
                <TableCell align="right">
                  {row.reviewsCount.toLocaleString("en-IN")}
                </TableCell>
                <TableCell align="right">{row.totalSellers}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {alert && (
        <Box
          sx={{
            mx: 2,
            mt: 1.5,
            px: 1.5,
            py: 1,
            borderRadius: 1.5,
            bgcolor: "#FDECEC",
            display: "flex",
            alignItems: "flex-start",
            gap: 1,
          }}
        >
          <WarningAmberRoundedIcon sx={{ fontSize: 18, color: textColors.danger, mt: 0.1 }} />
          <Typography sx={{ fontSize: "0.75rem", color: textColors.danger, fontWeight: 500 }}>
            {alert}
          </Typography>
        </Box>
      )}
    </ProductDashboardCard>
  );
};

export default PlatformPriceTable;
