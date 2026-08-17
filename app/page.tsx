import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardContent from "@/components/dashboard/DashboardContent";
import { DashboardDataProvider } from "@/components/providers/DashboardDataProvider";
import { getAdminDashboard } from "@/lib/adminDashboardApi";
import { mapAdminDashboard } from "@/lib/mapAdminDashboard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data, error } = await getAdminDashboard();
  const mapped = data ? mapAdminDashboard(data) : null;

  return (
    <DashboardDataProvider data={mapped} error={error}>
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </DashboardDataProvider>
  );
}
