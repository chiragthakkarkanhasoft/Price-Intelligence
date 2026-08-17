"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { ListingEvidenceRow } from "@/types/productComparison";

const ListingEvidence = ({ rows }: { rows: ListingEvidenceRow[] }) => {
  return (
    <ProductDashboardCard title="Listing Evidence Comparison" contentSx={{ px: 0 }}>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label="Listing evidence comparison">
          <TableHead>
            <TableRow>
              <TableCell>Attribute</TableCell>
              <TableCell>Flipkart</TableCell>
              <TableCell>Amazon</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.attribute} hover>
                <TableCell>
                  <Typography
                    sx={{ fontSize: "0.8125rem", fontWeight: 500, color: textColors.primary }}
                  >
                    {row.attribute}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      color:
                        row.flipkartOk === false
                          ? textColors.danger
                          : textColors.body,
                      fontWeight: row.flipkartOk === false ? 600 : 400,
                    }}
                  >
                    {row.flipkart}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      color:
                        row.amazonOk === false
                          ? textColors.danger
                          : textColors.body,
                      fontWeight: row.amazonOk === false ? 600 : 400,
                    }}
                  >
                    {row.amazon}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </ProductDashboardCard>
  );
};

export default ListingEvidence;
