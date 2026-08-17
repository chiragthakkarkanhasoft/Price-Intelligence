"use client";

import { createContext, useContext } from "react";
import type { MappedAdminDashboard } from "@/types/adminDashboard";

interface DashboardDataContextValue {
  data: MappedAdminDashboard | null;
  error: string | null;
}

const DashboardDataContext = createContext<DashboardDataContextValue>({
  data: null,
  error: null,
});

interface DashboardDataProviderProps {
  data: MappedAdminDashboard | null;
  error: string | null;
  children: React.ReactNode;
}

export const DashboardDataProvider = ({
  data,
  error,
  children,
}: DashboardDataProviderProps) => {
  return (
    <DashboardDataContext.Provider value={{ data, error }}>
      {children}
    </DashboardDataContext.Provider>
  );
};

export const useDashboardData = (): DashboardDataContextValue => {
  return useContext(DashboardDataContext);
};
