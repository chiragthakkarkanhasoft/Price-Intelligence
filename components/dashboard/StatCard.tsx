"use client";

import { textColors } from "@/theme/colors";
import { Box, Card, CardContent, Typography } from "@mui/material";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import DragHandleRoundedIcon from "@mui/icons-material/DragHandleRounded";
import {
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import type { KpiStat } from "@/types/dashboard";

interface StatCardProps {
  stat: KpiStat;
}

const StatCard = ({ stat }: StatCardProps) => {
  const Icon = stat.icon;
  const isUp = stat.direction === "up";
  const isDown = stat.direction === "down";
  const trendColor = isUp
    ? textColors.success
    : isDown
      ? textColors.danger
      : textColors.secondary;

  return (
    <Card
      sx={{
        height: "100%",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: 2,
          pb: "8px !important",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              bgcolor: stat.iconBg,
              color: stat.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon sx={{ fontSize: 20 }} />
          </Box>
          <Typography
            sx={{
              fontSize: "0.75rem",
              color: textColors.secondary,
              fontWeight: 500,
              lineHeight: 1.35,
              pt: 0.5,
            }}
          >
            {stat.title}
          </Typography>
        </Box>

        <Typography
          sx={{
            mt: 1.25,
            fontSize: "1.5rem",
            fontWeight: 700,
            color: textColors.heading,
            lineHeight: 1.2,
          }}
        >
          {stat.value}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            mt: 0.5,
            mb: 1,
          }}
        >
          <Typography sx={{ fontSize: "0.6875rem", color: textColors.subtle }}>
            {stat.comparisonLabel}
          </Typography>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              color: trendColor,
              fontSize: "0.6875rem",
              fontWeight: 600,
            }}
          >
            {isUp ? (
              <ArrowUpwardRoundedIcon sx={{ fontSize: 14 }} />
            ) : isDown ? (
              <ArrowDownwardRoundedIcon sx={{ fontSize: 14 }} />
            ) : (
              <DragHandleRoundedIcon sx={{ fontSize: 14 }} />
            )}
            {stat.changePrefix}
            {stat.change}
          </Box>
        </Box>

        <Box sx={{ height: 44, mt: "auto", mx: 0.25 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={stat.sparkline}
              margin={{ top: 6, right: 8, left: 8, bottom: 6 }}
            >
              <Line
                type="monotone"
                dataKey="value"
                stroke={stat.color}
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={{
                  r: 3.5,
                  fill: stat.color,
                  stroke: "#fff",
                  strokeWidth: 1.5,
                }}
                activeDot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
