import { CashRegisterEntity, CashRegisterCU, CashRegisterPaginate, CashRegisterUpdate } from './cash-register.entity';

export interface CashRegisterRepository {
  searchCashRegistersFromAnAccount(create_by: string, query: string): Promise<CashRegisterEntity[] | null>;
  getCashRegistersFromAnAccount(create_by: string): Promise<CashRegisterPaginate | null>;
  getACashRegisterFromAnAccount(create_by: string, cash_register_id: string): Promise<CashRegisterEntity | null>;
  createCashRegister(cash_register: CashRegisterCU): Promise<CashRegisterCU | null>;
  assignedInventory(create_by: string, cash_register_id: string, inventory: string): Promise<CashRegisterEntity | null>;
  removeAssingInventoryFromAllCashRegister(create_by: string, inventory: string): Promise<CashRegisterEntity | null>;
  removeAssignedInventory(
    create_by: string,
    cash_register_id: string,
    inventory: string,
  ): Promise<CashRegisterEntity | null>;
  updateCashRegister(
    created_by: string,
    cash_register_id: string,
    cash_register: CashRegisterUpdate,
  ): Promise<CashRegisterEntity | null>;
  deleteCashRegister(created_by: string, cash_register_id: string): Promise<CashRegisterEntity | null>;
}
