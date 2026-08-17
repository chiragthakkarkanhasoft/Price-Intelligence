"use client";

import DashboardCard from "@/components/ui/DashboardCard";
import { textColors } from "@/theme/colors";
import type { ComponentProps } from "react";

const ProductDashboardCard = (props: ComponentProps<typeof DashboardCard>) => {
  return <DashboardCard {...props} titleColor={textColors.productTitle} />;
};

export default ProductDashboardCard;
