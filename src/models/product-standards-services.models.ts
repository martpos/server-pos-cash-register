export interface DecreaseQuantityProduct {
  mmid: string;
  decrease_quantity: number;
}

export interface DocumentDecreaseQuantityProductResponse {
  acknowledged: boolean;
  matched_count: number;
  modified_count: number;
  upserted_count: number;
}
