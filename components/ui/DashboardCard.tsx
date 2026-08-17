"use client";

import { Card, CardContent, Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { textColors } from "@/theme/colors";

interface DashboardCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  height?: number | string;
  contentSx?: object;
  titleColor?: string;
}

const DashboardCard = ({
  title,
  action,
  children,
  height = "100%",
  contentSx,
  titleColor = textColors.productTitle,
}: DashboardCardProps) => {
  return (
    <Card
      sx={{
        height,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          pt: 1.75,
          pb: 1,
        }}
      >
        <Typography variant="h3" sx={{ color: titleColor }}>
          {title}
        </Typography>
        {action}
      </Box>
      <CardContent
        sx={{
          flex: 1,
          pt: 0.5,
          px: 2,
          pb: 2,
          "&:last-child": { pb: 2 },
          ...contentSx,
        }}
      >
        {children}
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
