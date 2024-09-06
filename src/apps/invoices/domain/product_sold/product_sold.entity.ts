export enum SaleType {
  Basic = 'basic',
  BoxUnit = 'box/unit',
  Bulk = 'bulk',
}

export interface ProductSoldEntity {
  mmid: string;
  product_name: string;
  barcode: string;
  sale_type: SaleType;
  quantity: number;
  price_initial: number;
  price_final: number;
  invoice_id: string;
}

export type ProductCreate = Omit<ProductSoldEntity, 'invoice_id'>;
