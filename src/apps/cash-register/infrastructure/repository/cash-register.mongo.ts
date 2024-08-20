import {
  CashRegisterCU,
  CashRegisterEntity,
  CashRegisterPaginate,
  CashRegisterRepository,
  CashRegisterUpdate,
} from '../../domain';
import { cashRegisterModel as model } from '../models';

export class CashRegisterMongo implements CashRegisterRepository {
  async removeAssingInventoryFromAllCashRegister(create_by: string, inventory: string): Promise<any | null> {
    try {
      const cashRegisterUpdated = await model.updateMany(
        { created_by: create_by },
        { $pull: { inventories: inventory } },
      );
      return cashRegisterUpdated;
    } catch (error) {
      return null;
    }
  }

  async removeAssignedInventory(
    create_by: string,
    cash_register_id: string,
    inventory: string,
  ): Promise<CashRegisterEntity | null> {
    try {
      const cashRegisterUpdated = await model.findOneAndUpdate(
        { created_by: create_by, uuid: cash_register_id },
        { $pull: { inventories: inventory } },
        { new: true },
      );
      return cashRegisterUpdated;
    } catch (error) {
      return null;
    }
  }
  async assignedInventory(
    create_by: string,
    cash_register_id: string,
    inventory: string,
  ): Promise<CashRegisterEntity | null> {
    try {
      const cashRegisterUpdated = await model.findOneAndUpdate(
        { created_by: create_by, uuid: cash_register_id },
        { $addToSet: { inventories: inventory } },
        { new: true },
      );
      return cashRegisterUpdated;
    } catch (error) {
      return null;
    }
  }
  async searchCashRegistersFromAnAccount(created_by: string, query: string): Promise<CashRegisterEntity[] | null> {
    if (!created_by) {
      return null;
    }

    try {
      const verifyCashRegister = await model.findOne({ created_by });

      if (!verifyCashRegister) {
        return null;
      }

      const results = await model.find({
        created_by,
        $or: [
          { uuid: { $regex: query, $options: 'i' } },
          { name: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
        ],
      });
      return results;
    } catch (error) {
      return null;
    }
  }

  async getCashRegistersFromAnAccount(created_by: string): Promise<CashRegisterPaginate | null> {
    try {
      if (!created_by) {
        return null;
      }

      const verifyCashRegister = await model.findOne({ created_by });

      if (!verifyCashRegister) {
        return null;
      }

      const cashRegister = await model.paginate({ created_by }, { page: 1, limit: 20, sort: { updatedAt: -1 } });
      return cashRegister;
    } catch (error) {
      return null;
    }
  }

  async getACashRegisterFromAnAccount(
    created_by: string,
    cash_register_id: string,
  ): Promise<CashRegisterEntity | null> {
    try {
      const cashRegister = await model.findOne({ created_by, uuid: cash_register_id });
      return cashRegister;
    } catch (error) {
      return null;
    }
  }

  async createCashRegister(cash_register: CashRegisterCU): Promise<CashRegisterEntity | null> {
    const cashRegisterCreated = await model.create(cash_register);
    return cashRegisterCreated;
  }

  async updateCashRegister(
    created_by: string,
    cash_register_id: string,
    cash_register: CashRegisterUpdate,
  ): Promise<CashRegisterEntity | null> {
    const cashRegisterUpdated = await model.findOneAndUpdate({ created_by, uuid: cash_register_id }, cash_register, {
      new: true,
    });
    return cashRegisterUpdated;
  }

  async deleteCashRegister(
    created_by: string,

    cash_register_id: string,
  ): Promise<CashRegisterEntity | null> {
    const cashRegisterDeleted = await model.findOneAndDelete({ created_by, uuid: cash_register_id }, { new: true });
    return cashRegisterDeleted;
  }
}
