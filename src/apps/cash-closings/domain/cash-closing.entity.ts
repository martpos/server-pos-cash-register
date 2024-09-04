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
