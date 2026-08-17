"use client";

import { Box, Button, IconButton, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import Link from "next/link";
import { textColors } from "@/theme/colors";

interface ProductComparisonHeaderProps {
  onMenuClick: () => void;
}

const ProductComparisonHeader = ({ onMenuClick }: ProductComparisonHeaderProps) => {
  const theme = useTheme();
  const showMenuButton = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <Box
      sx={{
        mb: 2.5,
        display: "flex",
        alignItems: "center",
        gap: 0.5,
      }}
    >
      {showMenuButton && (
        <IconButton
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          sx={{ color: textColors.nav }}
        >
          <MenuIcon />
        </IconButton>
      )}
      <Button
        component={Link}
        href="/"
        startIcon={<ArrowBackRoundedIcon sx={{ fontSize: 18 }} />}
        sx={{
          color: textColors.secondary,
          fontWeight: 500,
          fontSize: "0.875rem",
          px: 0.5,
          "&:hover": { bgcolor: "transparent", color: textColors.primary },
        }}
      >
        Back to Products
      </Button>
    </Box>
  );
};

export default ProductComparisonHeader;
