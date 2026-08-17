import type { ApiProductResponse } from "@/types/productApi";

export const PRODUCT_COMPARISON_API_URL =
  process.env.PRODUCT_COMPARISON_API_URL ??
  "https://multiperforate-lanora-overdetailed.ngrok-free.dev/product";

export const getProductComparison = async (): Promise<{
  data: ApiProductResponse | null;
  error: string | null;
}> => {
  try {
    const response = await fetch(PRODUCT_COMPARISON_API_URL, {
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
        error: `Product API failed with status ${response.status}`,
      };
    }

    const payload = (await response.json()) as ApiProductResponse;

    if (!payload?.product || !Array.isArray(payload.platforms)) {
      return {
        data: null,
        error: "Product API returned an unexpected response",
      };
    }

    return { data: payload, error: null };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load product comparison data";
    return { data: null, error: message };
  }
};
