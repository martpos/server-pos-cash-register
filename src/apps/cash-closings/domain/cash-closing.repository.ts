import { ResponseData } from '../../../models';
import { CashClosingRes, CashClosingCreate } from './cash-closing.entity';

export interface CashClosingRepository {
  getAccountCashClosings(created_by: string): Promise<ResponseData<any, CashClosingRes>>;
  getCashClosingsByRegister(created_by: string, cash_register_m_id: string): Promise<ResponseData<any, CashClosingRes>>;
  openCashRegister(cash_closing: CashClosingCreate): Promise<ResponseData<CashClosingRes>>;
  getCashClosingById(created_by: string, cash_closing_m_id: string): Promise<ResponseData<CashClosingRes>>;
  closeCashClosing(created_by: string, cash_register_m_id: string): Promise<ResponseData<CashClosingRes>>;
  getOpenCashRegister(created_by: string, cash_register_m_id: string): Promise<ResponseData<CashClosingRes>>;
}
