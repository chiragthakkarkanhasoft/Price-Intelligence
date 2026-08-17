export interface ApiProductSeller {
  seller_name: string;
  price: number;
  rating: string;
}

export interface ApiProductPlatform {
  platform_name: string;
  title: string;
  original_price: string;
  selling_price: string;
  discount_percentage: string;
  stock_status: string;
  rating: number;
  reviews_count: number;
  main_image: string;
  all_images: string[];
  tracked_url: string;
  sellers: ApiProductSeller[];
}

export interface ApiProductResponse {
  product: {
    name: string;
    color: string;
    storage: string;
    ram: string;
  };
  market_assessment: {
    match_confidence: string;
    price_gap_rupees: number;
    price_variance_percentage: number;
    cheaper_on: string;
  };
  platforms: ApiProductPlatform[];
}
