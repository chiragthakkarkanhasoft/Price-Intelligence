"use client";

import { textColors } from "@/theme/colors";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/ui/DashboardCard";
import type { MonitoringUpdate } from "@/types/dashboard";

const RecentMonitoringUpdate = ({
  updates,
}: {
  updates: MonitoringUpdate[];
}) => {
  return (
    <DashboardCard title="Recent Monitoring Update" contentSx={{ px: 0 }}>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label="Recent monitoring updates">
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Platform</TableCell>
              <TableCell align="right">Timestamp</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {updates.map((update, index) => (
              <TableRow key={update.id} hover>
                <TableCell>
                  <Typography sx={{ fontSize: "0.8125rem", color: textColors.subtle }}>
                    {index + 1}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      color: textColors.primary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {update.productName}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{ fontSize: "0.8125rem", color: textColors.secondary, whiteSpace: "nowrap" }}
                  >
                    {update.category}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: "0.8125rem", color: textColors.nav }}>
                    {update.platform}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      color: textColors.subtle,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {update.timestamp}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
  );
};

export default RecentMonitoringUpdate;
