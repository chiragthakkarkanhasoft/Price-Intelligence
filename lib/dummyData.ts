import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import type { NavItem } from "@/types/dashboard";

export const SIDEBAR_WIDTH = 240;

export const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: DashboardOutlinedIcon,
    path: "/",
  },
  {
    id: "product-comparison",
    label: "Product Comparison",
    icon: CompareArrowsOutlinedIcon,
    path: "/product-comparison",
  },
];
