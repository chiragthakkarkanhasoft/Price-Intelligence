import DashboardLayout from "@/components/layout/DashboardLayout";
import ProductComparisonContent from "@/components/product-comparison/ProductComparisonContent";
import { ProductComparisonProvider } from "@/components/providers/ProductComparisonProvider";
import { getProductComparison } from "@/lib/productApi";
import { mapProductComparison } from "@/lib/mapProductComparison";

export const dynamic = "force-dynamic";

export default async function ProductComparisonPage() {
  const { data, error } = await getProductComparison();
  const mapped = data ? mapProductComparison(data) : null;

  return (
    <ProductComparisonProvider data={mapped} error={error}>
      <DashboardLayout>
        <ProductComparisonContent />
      </DashboardLayout>
    </ProductComparisonProvider>
  );
}
