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
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { TrustRow } from "@/types/productComparison";

const strengthStyles = {
  Strong: { bgcolor: "#E8F8EF", color: textColors.success },
  Moderate: { bgcolor: "#FFF4E5", color: textColors.warning },
  Weak: { bgcolor: "#FDECEC", color: textColors.danger },
} as const;

const MarketplaceTrust = ({
  rows,
  insight,
}: {
  rows: TrustRow[];
  insight: string;
}) => {
  return (
    <ProductDashboardCard title="Marketplace Trust Comparison" contentSx={{ px: 0 }}>
      <TableContainer>
        <Table size="small" aria-label="Marketplace trust comparison">
          <TableHead>
            <TableRow>
              <TableCell>Platform</TableCell>
              <TableCell align="center">Rating</TableCell>
              <TableCell align="right">Reviews</TableCell>
              <TableCell align="center">Review Strength</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.platform}>
                <TableCell>
                  <Typography
                    sx={{ fontSize: "0.8125rem", fontWeight: 600, color: textColors.primary }}
                  >
                    {row.platform}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.25,
                      fontWeight: 600,
                      fontSize: "0.8125rem",
                      color: textColors.primary,
                    }}
                  >
                    <StarRoundedIcon sx={{ fontSize: 16, color: "#F5B301" }} />
                    {row.rating}
                  </Box>
                </TableCell>
                <TableCell align="right">{row.reviews.toLocaleString()}</TableCell>
                <TableCell align="center">
                  <Chip
                    label={row.strength}
                    size="small"
                    sx={{ ...strengthStyles[row.strength], fontWeight: 600 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ px: 2, pt: 1.25 }}>
        <Typography sx={{ fontSize: "0.75rem", color: textColors.secondary, lineHeight: 1.45 }}>
          {insight}
        </Typography>
      </Box>
    </ProductDashboardCard>
  );
};

export default MarketplaceTrust;
