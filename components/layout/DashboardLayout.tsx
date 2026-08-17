"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Box } from "@mui/material";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ProductComparisonHeader from "@/components/product-comparison/ProductComparisonHeader";
import { SIDEBAR_WIDTH } from "@/lib/dummyData";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isComparison = pathname.startsWith("/product-comparison");

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerClose} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { lg: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Box
          sx={{
            px: { xs: 1.5, sm: 2.5, md: 3 },
            py: { xs: 2, md: 2.5 },
            maxWidth: 1600,
          }}
        >
          {isComparison ? (
            <ProductComparisonHeader onMenuClick={handleDrawerToggle} />
          ) : (
            <Header onMenuClick={handleDrawerToggle} />
          )}
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
