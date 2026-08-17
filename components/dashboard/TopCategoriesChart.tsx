"use client";

import { textColors } from "@/theme/colors";
import { Box } from "@mui/material";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
  LabelList,
} from "recharts";
import DashboardCard from "@/components/ui/DashboardCard";
import type { CategoryBarItem } from "@/types/dashboard";

interface TopCategoriesChartProps {
  categories: CategoryBarItem[];
}

const TopCategoriesChart = ({ categories }: TopCategoriesChartProps) => {
  return (
    <DashboardCard title="Top Categories by Product Count">
      <Box sx={{ width: "100%", height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={categories}
            layout="vertical"
            margin={{ top: 4, right: 40, left: 8, bottom: 4 }}
            barCategoryGap="20%"
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="category"
              width={110}
              tick={{
                fill: textColors.secondary,
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />
            <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={14}>
              {categories.map((entry) => (
                <Cell key={entry.category} fill="#6C5CE7" />
              ))}
              <LabelList
                dataKey="count"
                position="right"
                style={{
                  fill: textColors.primary,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </DashboardCard>
  );
};

export default TopCategoriesChart;
