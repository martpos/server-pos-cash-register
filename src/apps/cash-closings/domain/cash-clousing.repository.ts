import { CashClousingEntity, CashClousingRes, ResponseData } from './cash-clousing.entity';

export interface CashClousingRepository {
  getAccountCashClosings(created_by: string): Promise<ResponseData<any, CashClousingRes> | null>;
  getCashClosuresByRegister(
    created_by: string,
    cash_register_mid: string,
  ): Promise<ResponseData<any, CashClousingRes> | null>;
  openCashRegister(cash_clousing: CashClousingEntity): Promise<ResponseData<CashClousingRes> | null>;
  getCashClosingById(created_by: string, cash_clousing_mid: string): Promise<ResponseData<CashClousingRes> | null>;
  closeCashClosing(created_by: string, cash_clousing_mid: string): Promise<ResponseData<CashClousingRes> | null>;
  updateCashClosing(created_by: string, cash_clousing_mid: string): Promise<ResponseData<CashClousingRes> | null>;
}
