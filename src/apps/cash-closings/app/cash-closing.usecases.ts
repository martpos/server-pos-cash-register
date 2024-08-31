import { CashClosingRepository, CashClosingValue } from '../domain';

export class CashClosingUseCases {
  constructor(private readonly use: CashClosingRepository) {}

  public getAccountCashClosings = async (created_by: string) => {
    const docs = await this.use.getAccountCashClosings(created_by);
    return docs;
  };

  public getCashClosingsByRegister = async (created_by: string, cash_register_m_id: string) => {
    const docs = await this.use.getCashClosingsByRegister(created_by, cash_register_m_id);
    return docs;
  };

  public openCashRegister = async (created_by: string, cash_register_m_id: string) => {
    const value = new CashClosingValue({ created_by, cash_register_m_id });
    const result = await this.use.openCashRegister(value);
    return result;
  };

  public getCashClosingById = async (created_by: string, cash_closing_m_id: string) => {
    const doc = await this.use.getCashClosingById(created_by, cash_closing_m_id);
    return doc;
  };

  public closeCashClosing = async (created_by: string, cash_register_m_id: string) => {
    const result = await this.use.closeCashClosing(created_by, cash_register_m_id);
    return result;
  };

  public getOpenCashRegister = async (created_by: string, cash_register_m_id: string) => {
    const result = await this.use.getOpenCashRegister(created_by, cash_register_m_id);
    return result;
  };
}
