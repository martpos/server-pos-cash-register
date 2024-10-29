import { mid } from '@mart-dev/id';
import { EntityCashClosing, OperationOpenCash } from './cash-closing.entity';

export class ValueCashClosing implements EntityCashClosing {
  mmid: string;
  closure_status: boolean;
  initial_cash: number;
  final_cash: number;
  cash_register_id: string;
  account_id: string;
  branch_id: string | null;
  employee_id: string | null;
  opened_at: Date;
  closed_at: Date | null;

  constructor(data: OperationOpenCash) {
    this.mmid = mid({ prefix: 'cc-', length: 32, charactersSet: 'all' });
    this.closure_status = true;
    this.initial_cash = data.initial_cash;
    this.final_cash = 0;
    this.cash_register_id = data.cash_register_id;
    this.account_id = data.account_id;
    this.branch_id = data.branch_id;
    this.employee_id = data.employee_id;
    this.opened_at = new Date();
    this.closed_at = null;
  }
}
