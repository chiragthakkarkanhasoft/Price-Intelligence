"use client";

import { createContext, useContext } from "react";
import type { MappedProductComparison } from "@/types/productComparison";

interface ProductComparisonContextValue {
  data: MappedProductComparison | null;
  error: string | null;
}

const ProductComparisonContext = createContext<ProductComparisonContextValue>({
  data: null,
  error: null,
});

interface ProductComparisonProviderProps {
  data: MappedProductComparison | null;
  error: string | null;
  children: React.ReactNode;
}

export const ProductComparisonProvider = ({
  data,
  error,
  children,
}: ProductComparisonProviderProps) => {
  return (
    <ProductComparisonContext.Provider value={{ data, error }}>
      {children}
    </ProductComparisonContext.Provider>
  );
};

export const useProductComparison = (): ProductComparisonContextValue => {
  return useContext(ProductComparisonContext);
};
