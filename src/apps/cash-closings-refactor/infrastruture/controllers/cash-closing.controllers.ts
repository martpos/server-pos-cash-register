import { Request, Response } from 'express';
import { UseCasesCashClosing } from '../../app';

export class ControllersCashClosing {
  constructor(private use: UseCasesCashClosing) {}

  public getCashClosingsByCashRegisterID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const query = req.query;
      const lang = req.lang;
      const translations = req.translations;
      const { cash_register_id } = req.params;

      const data = await this.use.getCashClosingsByCashRegisterID(auth.id, cash_register_id, {
        translations,
        language: lang,
        limit: Number(query.limit) || 10,
        page: Number(query.page) || 1,
        sort: query.sort ? String(query.sort) : undefined,
        search: query.search ? String(query.search) : undefined,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({
        code: 500,
        is_error: true,
        message: 'Internal Server Error',
        data: undefined,
      });
    }
  };

  public getCashClosingByID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_closing_id } = req.params;

      const data = await this.use.getCashClosingByID(auth.id, cash_closing_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({
        code: 500,
        is_error: true,
        message: 'Internal Server Error',
        data: undefined,
      });
    }
  };

  public getCurrentCashClosingByCashRegisterID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;

      const data = await this.use.getCurrentCashClosingByCashRegisterID(auth.id, cash_register_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({
        code: 500,
        is_error: true,
        message: 'Internal Server Error',
        data: undefined,
      });
    }
  };

  public openCashRegister = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;

      const data = await this.use.openCashRegister(
        {
          initial_cash: req.body.initial_cash,
          cash_register_id: req.body.cash_register_id,
          account_id: auth.id,
          branch_id: null,
          employee_id: null,
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type ? (String(query.response_type) as any) : undefined,
        },
      );

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({
        code: 500,
        is_error: true,
        message: 'Internal Server Error',
        data: undefined,
      });
    }
  };

  public closeCashRegister = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;

      const data = await this.use.closeCashRegister(
        auth.id,
        cash_register_id,
        req.body.final_cash,
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type ? (String(query.response_type) as any) : undefined,
        },
      );

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({
        code: 500,
        is_error: true,
        message: 'Internal Server Error',
        data: undefined,
      });
    }
  };
}
