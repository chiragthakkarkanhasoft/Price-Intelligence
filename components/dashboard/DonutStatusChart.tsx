"use client";

import { textColors } from "@/theme/colors";
import { Box, Stack, Typography } from "@mui/material";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import DashboardCard from "@/components/ui/DashboardCard";
import type { DonutSlice } from "@/types/dashboard";

interface DonutStatusChartProps {
  title: string;
  data: DonutSlice[];
  centerLabel: string;
  centerValue: string;
}

const DonutStatusChart = ({
  title,
  data,
  centerLabel,
  centerValue,
}: DonutStatusChartProps) => {
  return (
    <DashboardCard title={title}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          gap: 2,
          height: "100%",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: 160,
            height: 160,
            flexShrink: 0,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={70}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <Typography
              sx={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: textColors.heading,
                lineHeight: 1.2,
              }}
            >
              {centerValue}
            </Typography>
            <Typography sx={{ fontSize: "0.6875rem", color: textColors.subtle }}>
              {centerLabel}
            </Typography>
          </Box>
        </Box>

        <Stack spacing={1.25} sx={{ flex: 1, width: "100%" }}>
          {data.map((item) => (
            <Box
              key={item.name}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: item.color,
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ fontSize: "0.8125rem", color: textColors.nav }}>
                  {item.name}
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: textColors.primary,
                }}
              >
                {Number.isInteger(item.percentage)
                  ? item.percentage
                  : item.percentage.toFixed(1)}
                %
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </DashboardCard>
  );
};

export default DonutStatusChart;
