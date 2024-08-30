export interface CashClousingEntity {
  ref: string;
  cash_register_mid: string;
  created_by: string;
  uuid: string;
  mid: string;
  is_open: boolean;
  opened_at: Date;
  closed_at: Date | undefined;
  total_products_sold: number;
  money_generated: number;
}

export type CashClousingRes = Omit<CashClousingEntity, 'ref' | 'cash_register_mid' | 'created_by'>;
export type CashClousingCreate = Pick<CashClousingEntity, 'cash_register_mid' | 'created_by'>;

export interface ResponseData<D = any, P = any> {
  data: {
    pagination?: Pagination<P>;
    document?: D;
  };
  code: number;
  message?: string;
  is_error?: boolean;
}

export interface Pagination<T = any> {
  docs: T[];
  current_page: number;
  total_page: number;
  items: number;
  total_items: number;
  limit: number;
}
