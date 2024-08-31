import { Request, Response } from 'express';
import { CashClosingUseCases } from '../../app';

export class CashClosingController {
  constructor(private use: CashClosingUseCases) {}

  public getAccountCashClosings = async (req: Request, res: Response) => {
    const { auth } = req;
    const data = await this.use.getAccountCashClosings(auth.id);
    return res.status(data.code).json(data);
  };

  public getCashClosingsByRegister = async (req: Request, res: Response) => {
    const { auth, params } = req;
    const data = await this.use.getCashClosingsByRegister(auth.id, params.cash_register_m_id);
    return res.status(data.code).json(data);
  };

  public openCashRegister = async (req: Request, res: Response) => {
    const { auth, body } = req;
    const data = await this.use.openCashRegister(auth.id, body.cash_register_m_id);
    return res.status(data.code).json(data);
  };

  public getCashClosingById = async (req: Request, res: Response) => {
    const { auth, params } = req;
    const data = await this.use.getCashClosingById(auth.id, params.cash_closing_m_id);
    return res.status(data.code).json(data);
  };

  public closeCashClosing = async (req: Request, res: Response) => {
    const { auth, params } = req;
    const data = await this.use.closeCashClosing(auth.id, params.cash_register_m_id);
    return res.status(data.code).json(data);
  };

  public getOpenCashRegister = async (req: Request, res: Response) => {
    const { auth, params } = req;
    const data = await this.use.getOpenCashRegister(auth.id, params.cash_register_m_id);
    return res.status(data.code).json(data);
  };
}
