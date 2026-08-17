"use client";

import { Box, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import ProductDashboardCard from "@/components/product-comparison/ProductDashboardCard";
import { textColors } from "@/theme/colors";
import type { PriceBarItem } from "@/types/productComparison";

interface PriceComparisonChartProps {
  items: PriceBarItem[];
  insight: string;
}

const PriceComparisonChart = ({ items, insight }: PriceComparisonChartProps) => {
  const values = items.map((item) => item.value);
  const minValue = values.length ? Math.min(...values) : 0;
  const maxValue = values.length ? Math.max(...values) : 0;
  const padding = Math.max(Math.round((maxValue - minValue) * 0.15), 500);

  return (
    <ProductDashboardCard title="Price Comparison">
      <Box sx={{ width: "100%", height: Math.max(160, items.length * 56) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={items}
            layout="vertical"
            margin={{ top: 4, right: 56, left: 8, bottom: 4 }}
            barCategoryGap="28%"
          >
            <XAxis
              type="number"
              domain={[Math.max(minValue - padding, 0), maxValue + padding]}
              tickFormatter={(v: number) => `₹${Math.round(v / 1000)}K`}
              tick={{ fill: textColors.subtle, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={130}
              tick={{ fill: textColors.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
              {items.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
              <LabelList
                dataKey="display"
                position="right"
                style={{
                  fill: textColors.primary,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>

      <Box
        sx={{
          mt: 1.5,
          px: 1.5,
          py: 1.25,
          borderRadius: 1.5,
          bgcolor: "#EEF3FD",
          display: "flex",
          alignItems: "flex-start",
          gap: 1,
        }}
      >
        <InfoOutlinedIcon sx={{ fontSize: 18, color: textColors.link, mt: 0.1 }} />
        <Typography sx={{ fontSize: "0.75rem", color: textColors.link, lineHeight: 1.45 }}>
          {insight}
        </Typography>
      </Box>
    </ProductDashboardCard>
  );
};

export default PriceComparisonChart;
