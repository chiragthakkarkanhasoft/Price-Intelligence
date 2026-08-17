"use client";

import { textColors } from "@/theme/colors";
import { Box, Typography, IconButton, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const theme = useTheme();
  const showMenuButton = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <Box sx={{ mb: 2.5 }}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
        {showMenuButton && (
          <IconButton
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            sx={{ mt: 0.25, color: textColors.nav }}
          >
            <MenuIcon />
          </IconButton>
        )}
        <Box>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "1.25rem", md: "1.5rem" },
              fontWeight: 700,
              color: textColors.productTitle,
              mb: 0.25,
            }}
          >
            Executive Overview
          </Typography>
          <Typography
            sx={{
              fontSize: "0.8125rem",
              color: textColors.secondary,
              fontWeight: 400,
            }}
          >
            Complete business overview and performance at a glance
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
