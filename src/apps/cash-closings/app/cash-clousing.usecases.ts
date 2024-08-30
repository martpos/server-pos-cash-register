import { CashClousingRepository, CashClousingValue } from '../domain';

export class CashClousingUseCases {
  constructor(private readonly use: CashClousingRepository) {}

  public getAccountCashClosings = async (created_by: string) => {
    const docs = await this.use.getAccountCashClosings(created_by);
    return docs;
  };

  public getCashClosuresByRegister = async (created_by: string, cash_register_mid: string) => {
    const docs = await this.use.getCashClosuresByRegister(created_by, cash_register_mid);
    return docs;
  };

  public openCashRegister = async (created_by: string, cash_register_mid: string) => {
    const value = new CashClousingValue({ created_by, cash_register_mid });
    const result = await this.use.openCashRegister(value);
    return result;
  };

  public getCashClosingById = async (created_by: string, cash_clousing_mid: string) => {
    const doc = await this.use.getCashClosingById(created_by, cash_clousing_mid);
    return doc;
  };

  public closeCashClosing = async (created_by: string, cash_clousing_mid: string) => {
    const result = await this.use.closeCashClosing(created_by, cash_clousing_mid);
    return result;
  };

  public updateCashClosing = async (created_by: string, cash_clousing_mid: string) => {
    const result = await this.use.updateCashClosing(created_by, cash_clousing_mid);
    return result;
  };
}
