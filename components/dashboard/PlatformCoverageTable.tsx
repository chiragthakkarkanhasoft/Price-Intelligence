"use client";

import { textColors } from "@/theme/colors";
import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/ui/DashboardCard";
import type { PlatformCoverageRow } from "@/types/dashboard";

interface PlatformCoverageTableProps {
  rows: PlatformCoverageRow[];
}

const PlatformCoverageTable = ({ rows }: PlatformCoverageTableProps) => {
  return (
    <DashboardCard title="Platform Coverage & Data Health" contentSx={{ px: 0 }}>
      <TableContainer>
        <Table size="small" aria-label="Platform coverage table">
          <TableHead>
            <TableRow>
              <TableCell>Platform</TableCell>
              <TableCell align="right">Products Captured</TableCell>
              <TableCell align="right">Successful Captures</TableCell>
              <TableCell align="right">Complete Listings</TableCell>
              <TableCell align="right">Missing Data</TableCell>
              <TableCell align="center">Data Health</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.platform}
                sx={{
                  bgcolor: row.isTotal ? "#FAFBFC" : "transparent",
                  "& td": {
                    fontWeight: row.isTotal ? 700 : 400,
                    color: textColors.primary,
                  },
                }}
              >
                <TableCell>
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      fontWeight: row.isTotal ? 700 : 500,
                      color: textColors.primary,
                    }}
                  >
                    {row.platform}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  {row.productsCaptured.toLocaleString()}
                </TableCell>
                <TableCell align="right">
                  {row.successfulCaptures.toLocaleString()}
                </TableCell>
                <TableCell align="right">
                  {row.completeListings.toLocaleString()}
                </TableCell>
                <TableCell align="right">
                  {row.missingData.toLocaleString()}
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={`${row.dataHealth}%`}
                    size="small"
                    sx={{
                      bgcolor: "#E8F8EF",
                      color: textColors.success,
                      fontWeight: 700,
                      minWidth: 52,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
  );
};

export default PlatformCoverageTable;
