"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { textColors } from "@/theme/colors";
import {
  Avatar,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { navItems, SIDEBAR_WIDTH } from "@/lib/dummyData";
import { useDashboardData } from "@/components/providers/DashboardDataProvider";
import { useProductComparison } from "@/components/providers/ProductComparisonProvider";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const isComparison = pathname.startsWith("/product-comparison");
  const { data } = useDashboardData();
  const { data: comparisonData } = useProductComparison();
  const quickStats = data?.quickStats ?? [];
  const recentlyViewedProducts = comparisonData?.recentlyViewed ?? [];

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#F8F7FC",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          px: 2.25,
          py: 2.25,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.5,
            bgcolor: "primary.main",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: "0.9375rem",
            flexShrink: 0,
          }}
        >
          Pi
        </Box>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "0.9375rem",
            color: textColors.primary,
            lineHeight: 1.2,
          }}
        >
          Price Intelligence
        </Typography>
      </Box>

      <Box sx={{ px: 1.5, flex: 1 }}>
        <List disablePadding>
          {navItems.map((item) => {
            const Icon = item.icon;
            const selected =
              item.path === "/"
                ? pathname === "/"
                : pathname.startsWith(item.path);

            return (
              <ListItemButton
                key={item.id}
                component={Link}
                href={item.path}
                selected={selected}
                onClick={onNavigate}
                sx={{
                  borderRadius: 1.5,
                  mb: 0.5,
                  py: 1,
                  px: 1.5,
                  borderLeft: selected ? "3px solid" : "3px solid transparent",
                  borderColor: selected ? "primary.main" : "transparent",
                  bgcolor: selected ? "#EDE9FE" : "transparent",
                  color: selected ? "primary.main" : textColors.nav,
                  "&.Mui-selected": {
                    bgcolor: "#EDE9FE",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "#E8E4FF",
                    },
                  },
                  "&:hover": {
                    bgcolor: selected ? "#E8E4FF" : "rgba(108, 92, 231, 0.06)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: selected ? "primary.main" : textColors.secondary,
                  }}
                >
                  <Icon sx={{ fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: "0.875rem",
                        fontWeight: selected ? 600 : 500,
                      },
                    },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Box sx={{ px: 2.25, pb: 2.5, pt: 1 }}>
        {isComparison ? (
          <>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: textColors.subtle,
                mb: 1.25,
              }}
            >
              Recently Viewed
            </Typography>
            <Stack spacing={1.25}>
              {recentlyViewedProducts.map((product) => (
                <Box
                  key={product.id}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: "#E8ECF4",
                      color: textColors.secondary,
                      fontSize: "0.625rem",
                      fontWeight: 700,
                    }}
                  >
                    {product.initials}
                  </Avatar>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        color: textColors.primary,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.6875rem",
                        fontWeight: 600,
                        color: textColors.secondary,
                      }}
                    >
                      {product.price}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </>
        ) : (
          <>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: textColors.subtle,
                mb: 1.25,
              }}
            >
              Quick Stats
            </Typography>
            <Stack spacing={1}>
              {quickStats.map((stat) => (
                <Box
                  key={stat.label}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      color: textColors.secondary,
                      fontWeight: 400,
                    }}
                  >
                    {stat.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      color: textColors.primary,
                      fontWeight: 700,
                    }}
                  >
                    {stat.value}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </>
        )}
      </Box>
    </Box>
  );
};

const Sidebar = ({ mobileOpen, onClose }: SidebarProps) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  if (isDesktop) {
    return (
      <Drawer
        variant="permanent"
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: SIDEBAR_WIDTH,
            boxSizing: "border-box",
            borderRight: "1px solid #EEF1F6",
            bgcolor: "#F8F7FC",
          },
        }}
      >
        <SidebarContent />
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        [`& .MuiDrawer-paper`]: {
          width: SIDEBAR_WIDTH,
          boxSizing: "border-box",
          bgcolor: "#F8F7FC",
        },
      }}
    >
      <SidebarContent onNavigate={onClose} />
    </Drawer>
  );
};

export default Sidebar;
