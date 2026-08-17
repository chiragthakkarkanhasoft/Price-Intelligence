"use client";

import Grid from "@mui/material/Grid";
import StatCard from "@/components/dashboard/StatCard";
import type { KpiStat } from "@/types/dashboard";

interface KpiCardsProps {
  stats: KpiStat[];
}

const KpiCards = ({ stats }: KpiCardsProps) => {
  return (
    <Grid container spacing={2}>
      {stats.map((stat) => (
        <Grid key={stat.id} size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard stat={stat} />
        </Grid>
      ))}
    </Grid>
  );
};

export default KpiCards;
