import { CashRegisterCU, CashRegisterRepository, CashRegisterUpdate, CashRegisterValue } from '../domain';

export class CashRegisterUseCases {
  constructor(private readonly use: CashRegisterRepository) {}

  public searchCashRegistersFromAnAccount = async (created_by: string, query: string) => {
    const cashRegisters = await this.use.searchCashRegistersFromAnAccount(created_by, query);
    return cashRegisters;
  };

  public getCashRegistersFromAnAccount = async (created_by: string) => {
    const cashRegisters = await this.use.getCashRegistersFromAnAccount(created_by);
    return cashRegisters;
  };

  public getACashRegisterFromAnAccount = async (created_by: string, cash_register_id: string) => {
    const cashRegister = await this.use.getACashRegisterFromAnAccount(created_by, cash_register_id);
    return cashRegister;
  };

  public createCashRegister = async (data: CashRegisterCU) => {
    const value = new CashRegisterValue(data);
    const cashRegister = await this.use.createCashRegister(value);
    return cashRegister;
  };

  public assignedInventory = async (create_by: string, cash_register_id: string, inventory: string) => {
    const cashRegister = await this.use.assignedInventory(create_by, cash_register_id, inventory);
    return cashRegister;
  };

  public removeAssignedInventory = async (create_by: string, cash_register_id: string, inventory: string) => {
    const cashRegister = await this.use.removeAssignedInventory(create_by, cash_register_id, inventory);
    return cashRegister;
  };

  public removeAssingInventoryFromAllCashRegister = async (create_by: string, inventory: string) => {
    const cashRegister = await this.use.removeAssingInventoryFromAllCashRegister(create_by, inventory);
    return cashRegister;
  };

  public updateCashRegister = async (
    created_by: string,
    cash_register_id: string,
    cash_register: CashRegisterUpdate,
  ) => {
    const cashRegister = await this.use.updateCashRegister(created_by, cash_register_id, cash_register);
    return cashRegister;
  };

  public deleteCashRegister = async (created_by: string, cash_register_id: string) => {
    const cashRegister = await this.use.deleteCashRegister(created_by, cash_register_id);
    return cashRegister;
  };
}
