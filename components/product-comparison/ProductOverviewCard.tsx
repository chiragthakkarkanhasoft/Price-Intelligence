"use client";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import { textColors } from "@/theme/colors";
import type { ProductOverview } from "@/types/productComparison";

const ProductOverviewCard = ({ overview }: { overview: ProductOverview }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2.5,
            alignItems: { xs: "stretch", md: "flex-start" },
          }}
        >
          <Avatar
            src={overview.image}
            alt={overview.title}
            variant="rounded"
            sx={{
              width: { xs: 88, md: 104 },
              height: { xs: 88, md: 104 },
              bgcolor: "#EEF1F6",
              color: textColors.secondary,
              fontSize: "1.25rem",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {overview.initials}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.125rem" },
                fontWeight: 700,
                color: textColors.heading,
                lineHeight: 1.35,
                mb: 0.75,
              }}
            >
              {overview.title}
            </Typography>
            <Typography sx={{ fontSize: "0.8125rem", color: textColors.secondary, mb: 1.5 }}>
              Brand: {overview.brand} | Capacity: {overview.capacity} | Load Type:{" "}
              {overview.loadType} | Color: {overview.color}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ alignItems: { sm: "center" } }}
            >
              <Box sx={{ minWidth: { sm: 160 } }}>
                <Typography
                  sx={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    color: textColors.success,
                    mb: 0.5,
                  }}
                >
                  Match Confidence {overview.matchConfidence}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={overview.matchConfidence}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "#E8F8EF",
                    "& .MuiLinearProgress-bar": {
                      bgcolor: textColors.success,
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.25,
                }}
              >
                {overview.attributes.map((attr) => {
                  const matched = attr.status === "matched";
                  return (
                    <Box
                      key={attr.label}
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      {matched ? (
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 16, color: textColors.success }}
                        />
                      ) : (
                        <RadioButtonUncheckedRoundedIcon
                          sx={{ fontSize: 16, color: textColors.subtle }}
                        />
                      )}
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          color: matched ? textColors.body : textColors.subtle,
                          fontWeight: 500,
                        }}
                      >
                        {attr.label}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Stack>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductOverviewCard;
