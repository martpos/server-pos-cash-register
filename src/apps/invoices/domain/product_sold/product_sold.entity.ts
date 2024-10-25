export enum SaleType {
  Basic = 'basic',
  BoxUnit = 'box/unit',
  Bulk = 'bulk',
}

export interface ProductSoldEntity {
  name: string;
  price_final: number;
  initial_price: number;
  barcode: string;
  price_final_plus_iva: number;
  quantity: number;
  iva: number;
  mmid: string;
  invoice_id: string;
  sale_type: SaleType;
  created_at: Date;
  updated_at: Date;
}

export interface DecreaseQuantityProduct {
  mmid: string;
  decrease_quantity: number;
}

export type ProductCreate = Omit<ProductSoldEntity, 'invoice_id'>;
