"use client";

import {
  Button,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { textColors } from "@/theme/colors";
import type { ComparisonFooterData } from "@/types/productComparison";

const ComparisonFooter = ({
  footer,
  platformLinks,
}: {
  footer: ComparisonFooterData;
  platformLinks: Array<{ platform: string; url: string }>;
}) => {
  const flipkartUrl = platformLinks.find(
    (link) => link.platform.toLowerCase() === "flipkart",
  )?.url;
  const amazonUrl = platformLinks.find(
    (link) => link.platform.toLowerCase() === "amazon",
  )?.url;
  return (
    <Card>
      <CardContent sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: textColors.productTitle,
                mb: 1,
              }}
            >
              Comparison Summary
            </Typography>
            <List dense disablePadding>
              {footer.summary.map((item) => (
                <ListItem key={item} alignItems="flex-start" sx={{ px: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 18, mt: 0.7 }}>
                    <CircleIcon sx={{ fontSize: 6, color: textColors.secondary }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: "0.8125rem",
                          color: textColors.body,
                          lineHeight: 1.45,
                        },
                      },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: textColors.productTitle,
                mb: 1,
              }}
            >
              Recommended Actions
            </Typography>
            <List dense disablePadding>
              {footer.actions.map((item) => (
                <ListItem key={item} alignItems="flex-start" sx={{ px: 0, py: 0.4 }}>
                  <ListItemIcon sx={{ minWidth: 26, mt: 0.2 }}>
                    <CheckCircleOutlineRoundedIcon
                      sx={{ fontSize: 16, color: textColors.success }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={item}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: "0.8125rem",
                          color: textColors.body,
                          lineHeight: 1.45,
                        },
                      },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: textColors.productTitle,
                mb: 1.25,
              }}
            >
              Quick Actions
            </Typography>
            <Stack spacing={1} direction={{ xs: "column", sm: "row", md: "column" }} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Button
                variant="contained"
                startIcon={<OpenInNewRoundedIcon />}
                disabled={!flipkartUrl}
                onClick={() => {
                  if (flipkartUrl) {
                    window.open(flipkartUrl, "_blank", "noopener,noreferrer");
                  }
                }}
                sx={{ bgcolor: "#2874F0", "&:hover": { bgcolor: "#1F5FC7" } }}
              >
                Open Flipkart
              </Button>
              <Button
                variant="contained"
                startIcon={<OpenInNewRoundedIcon />}
                disabled={!amazonUrl}
                onClick={() => {
                  if (amazonUrl) {
                    window.open(amazonUrl, "_blank", "noopener,noreferrer");
                  }
                }}
                sx={{ bgcolor: "#232F3E", "&:hover": { bgcolor: "#131A22" } }}
              >
                Open Amazon
              </Button>
              <Button variant="outlined" startIcon={<StorefrontOutlinedIcon />}>
                Review Seller Offers
              </Button>
              <Button variant="outlined" startIcon={<NotificationsActiveOutlinedIcon />}>
                Create Price Alert
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<FlagOutlinedIcon />}
                sx={{ borderColor: textColors.danger, color: textColors.danger }}
              >
                Flag Data Issue
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ComparisonFooter;
