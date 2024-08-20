import { Request, Response } from 'express';
import { CashRegisterUseCases } from '../../app';

export class CashRegisterController {
  constructor(private use: CashRegisterUseCases) {}

  public getCashRegistersFromAnAccount = async (req: Request, res: Response) => {
    const { auth } = req;
    const cashRegisters = await this.use.getCashRegistersFromAnAccount(auth.id);

    if (cashRegisters === null) {
      return res.status(404).json({
        code: 404,
        message: 'No cash registers found',
        cash_registers: null,
      });
    }

    return res.json({
      code: 204,
      message: 'Complete search cash registers.',
      cash_registers: cashRegisters,
    });
  };

  public getACashRegisterFromAnAccount = async (req: Request, res: Response) => {
    const { params, auth } = req;

    if (params.cash_register_id === undefined) {
      return res.status(403).json({
        code: 403,
        message: 'ID Cash Registers is required',
        cash_register: null,
      });
    }

    const cashRegister = await this.use.getACashRegisterFromAnAccount(auth.id, params.cash_register_id);

    if (cashRegister === null) {
      return res.status(404).json({
        code: 404,
        message: 'Cash Registers not found',
        cash_register: null,
      });
    }

    if (cashRegister?.created_by !== auth.id) {
      return res.status(401).json({
        code: 401,
        message: 'Unauthorized access this cash registers',
        cash_register: null,
      });
    }

    return res.status(200).json({
      code: 200,
      message: 'Cash Registers was obtained correctly',
      cash_register: cashRegister,
    });
  };

  public searchCashRegistersFromAnAccount = async (req: Request, res: Response) => {
    try {
      const { query, auth } = req;
      const results = await this.use.searchCashRegistersFromAnAccount(auth.id, query.search as string);
      return res.json({ results });
    } catch (error) {
      return res.json({ results: null });
    }
  };

  public createCashRegister = async (req: Request, res: Response) => {
    const { body, auth } = req;
    const cashRegister = await this.use.createCashRegister({
      name: body.name,
      pin: body.pin,
      total_products_sold: body.total_products_sold,
      money_generated: body.money_generated,
      inventories: body.inventories,
      created_by: auth.id,
    });
    return res.status(201).json({
      code: 201,
      message: 'Cash register created successfully',
      cash_register: cashRegister,
    });
  };

  public updateCashRegister = async (req: Request, res: Response) => {
    const { body, params, auth } = req;

    const cashRegister = await this.use.updateCashRegister(auth.id, params.cash_register_id, {
      name: body.name,
    });

    return res.json({
      code: 200,
      message: 'Cash register has been updated',
      cash_register: cashRegister,
    });
  };

  public assignedInventory = async (req: Request, res: Response) => {
    const { body, params, auth } = req;

    const cashRegister = await this.use.assignedInventory(auth.id, params.cash_register_id, body.inventory_id);

    return res.json({
      code: 200,
      message: 'A new inventory was added',
      cash_register: cashRegister,
    });
  };

  public deleteAssignedInventory = async (req: Request, res: Response) => {
    const { body, params, auth } = req;

    const cashRegister = await this.use.removeAssignedInventory(auth.id, params.cash_register_id, body.inventory_id);

    return res.json({
      code: 200,
      message: 'Inventory removed successfully',
      cash_register: cashRegister,
    });
  };

  public removeAssingInventoryFromAllCashRegister = async (req: Request, res: Response) => {
    const { body, auth } = req;
    const cashRegister = await this.use.removeAssingInventoryFromAllCashRegister(auth.id, body.inventory_id);

    return res.json({
      code: 200,
      message: 'Inventory removed successfully',
      cash_register: cashRegister,
    });
  };

  public deleteCashRegister = async (req: Request, res: Response) => {
    const { params, auth } = req;

    const cashRegister = await this.use.deleteCashRegister(auth.id, params.cash_register_id);
    return res.json({
      code: 200,
      message: 'Cash register has been deleted',
      cash_register: cashRegister,
    });
  };
}
