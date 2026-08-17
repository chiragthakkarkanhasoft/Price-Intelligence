"use client";

import { textColors } from "@/theme/colors";
import {
  Avatar,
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
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import DashboardCard from "@/components/ui/DashboardCard";
import { getInitials, isRemoteImage } from "@/lib/formatters";
import type { PriceAlert, SeverityLevel } from "@/types/dashboard";

const getSeverityColor = (severity: SeverityLevel) => {
  if (severity === "High") return textColors.danger;
  if (severity === "Medium") return textColors.warning;
  return textColors.success;
};

const RecentPriceAlerts = ({ alerts }: { alerts: PriceAlert[] }) => {
  return (
    <DashboardCard title="Recent Price Alerts" contentSx={{ px: 0 }}>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label="Recent price alerts">
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell align="center">Platform</TableCell>
              <TableCell>Alert Type</TableCell>
              <TableCell>Severity</TableCell>
              <TableCell align="right">Price Change</TableCell>
              <TableCell align="right">Alert Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {alerts.map((alert) => {
              const isIncrease = alert.priceChange > 0;
              const isDecrease = alert.priceChange < 0;
              const changeColor = isIncrease
                ? textColors.danger
                : isDecrease
                  ? textColors.success
                  : textColors.secondary;

              return (
                <TableRow key={alert.id} hover>
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        minWidth: 160,
                      }}
                    >
                      <Avatar
                        src={isRemoteImage(alert.productImage) ? alert.productImage : undefined}
                        alt={alert.productName}
                        variant="rounded"
                        sx={{
                          width: 28,
                          height: 28,
                          bgcolor: "#E2E8F0",
                          color: textColors.secondary,
                          fontSize: "0.625rem",
                          fontWeight: 700,
                        }}
                      >
                        {getInitials(alert.productName)}
                      </Avatar>
                      <Typography
                        sx={{
                          fontSize: "0.8125rem",
                          fontWeight: 500,
                          color: textColors.primary,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {alert.productName}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={alert.platform}
                      size="small"
                      sx={{
                        bgcolor: "#F1F5F9",
                        color: textColors.nav,
                        fontWeight: 600,
                        minWidth: 28,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography
                      sx={{ fontSize: "0.8125rem", color: textColors.nav, whiteSpace: "nowrap" }}
                    >
                      {alert.alertType}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: getSeverityColor(alert.severity),
                      }}
                    >
                      {alert.severity}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: changeColor,
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {isIncrease && <ArrowDropUpIcon sx={{ fontSize: 20 }} />}
                      {isDecrease && <ArrowDropDownIcon sx={{ fontSize: 20 }} />}
                      {alert.priceChange === 0
                        ? "—"
                        : `${alert.currency}${Math.abs(alert.priceChange).toLocaleString("en-IN")}${
                            typeof alert.priceChangePercent === "number"
                              ? ` (${Math.abs(alert.priceChangePercent)}%)`
                              : ""
                          }`}
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: textColors.subtle,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {alert.alertTime}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
  );
};

export default RecentPriceAlerts;
