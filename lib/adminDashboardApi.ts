import type { ApiAdminDashboardResponse } from "@/types/adminDashboard";

export const ADMIN_DASHBOARD_API_URL =
  process.env.ADMIN_DASHBOARD_API_URL ??
  "https://multiperforate-lanora-overdetailed.ngrok-free.dev/admin-dashboard";

export const getAdminDashboard = async (): Promise<{
  data: ApiAdminDashboardResponse | null;
  error: string | null;
}> => {
  try {
    const response = await fetch(ADMIN_DASHBOARD_API_URL, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "ngrok-skip-browser-warning": "true",
      },
    });

    if (!response.ok) {
      return {
        data: null,
        error: `Dashboard API failed with status ${response.status}`,
      };
    }

    const payload = (await response.json()) as ApiAdminDashboardResponse;

    if (!payload.success) {
      return {
        data: null,
        error: payload.message || "Dashboard API returned an unsuccessful response",
      };
    }

    return { data: payload, error: null };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load dashboard data";
    return { data: null, error: message };
  }
};
