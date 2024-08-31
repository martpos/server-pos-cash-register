export interface CashClosingEntity {
  ref: string;
  cash_register_m_id: string;
  created_by: string;
  uuid: string;
  m_id: string;
  is_open: boolean;
  opened_at: Date;
  closed_at: Date | undefined;
  total_products_sold: number;
  money_generated: number;
}

export type CashClosingRes = Partial<Omit<CashClosingEntity, 'ref' | 'cash_register_m_id' | 'created_by'>>;
export type CashClosingCreate = Pick<CashClosingEntity, 'cash_register_m_id' | 'created_by'>;

export interface ResponseData<D = any, P = any> {
  data?: {
    pagination?: Pagination<P>;
    document?: D;
  } | null;
  code: number;
  message?: string;
  is_error?: boolean;
}

export interface Pagination<T = any> {
  docs?: T[];
  current_page?: number;
  total_page?: number;
  total_items?: number;
  limit?: number;
}
