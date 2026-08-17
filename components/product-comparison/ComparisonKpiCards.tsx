"use client";

import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import { textColors } from "@/theme/colors";
import type { ComparisonKpi } from "@/types/productComparison";

const ComparisonKpiCards = ({ kpis }: { kpis: ComparisonKpi[] }) => {
  return (
    <Grid container spacing={2}>
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <Grid key={kpi.id} size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "8px",
                    bgcolor: kpi.iconBg,
                    color: kpi.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1.25,
                  }}
                >
                  <Icon sx={{ fontSize: 18 }} />
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.6875rem",
                    color: textColors.secondary,
                    fontWeight: 500,
                    lineHeight: 1.35,
                    mb: 0.75,
                    minHeight: 32,
                  }}
                >
                  {kpi.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: kpi.id === "market-position" ? "1rem" : "1.25rem",
                    fontWeight: 700,
                    color:
                      kpi.id === "market-position"
                        ? textColors.link
                        : textColors.heading,
                    lineHeight: 1.2,
                    mb: 0.5,
                  }}
                >
                  {kpi.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    color: kpi.subtitleColor ?? textColors.secondary,
                    lineHeight: 1.35,
                  }}
                >
                  {kpi.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default ComparisonKpiCards;
