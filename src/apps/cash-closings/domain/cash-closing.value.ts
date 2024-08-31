import { CashClosingCreate, CashClosingEntity } from './cash-closing.entity';
import { mid } from '@mart-dev/id';
import { v4 as uuid } from 'uuid';

export class CashClosingValue implements CashClosingEntity {
  ref: string;
  cash_register_m_id: string;
  created_by: string;
  uuid: string;
  m_id: string;
  is_open: boolean;
  total_products_sold: number;
  money_generated: number;
  opened_at: Date;
  closed_at: Date | undefined;

  constructor(data: CashClosingCreate) {
    this.ref = mid({ prefix: 'ref_', length: 32 });
    this.cash_register_m_id = data.cash_register_m_id;
    this.created_by = data.created_by;
    this.uuid = uuid();
    this.m_id = mid({ prefix: 'ccm_', length: 32 });
    this.is_open = true;
    this.opened_at = new Date();
    this.closed_at = undefined;
    this.total_products_sold = 0;
    this.money_generated = 0;
  }
}
