import { Request, Response } from 'express';
import { UseCasesCashRegisters } from '../../app';

export class ControllerCashRegisters {
  constructor(private use: UseCasesCashRegisters) {}

  public getACashRegister = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;

      const data = await this.use.getACashRegister(auth.id, cash_register_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type
          ? (String(query.response_type) as any)
          : undefined,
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

  public getCashRegisters = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const query = req.query;
      const lang = req.lang;
      const translations = req.translations;

      const data = await this.use.getCashRegisters(auth.id, {
        translations,
        language: lang,
        limit: Number(query.limit) || 10,
        page: Number(query.page) || 1,
        sort: query.sort ? String(query.sort) : undefined,
        search: query.search ? String(query.search) : undefined,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type
          ? (String(query.response_type) as any)
          : undefined,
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

  public assingInventoryCashRegister = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;
      const { inventory_id } = req.body;

      const data = await this.use.assingInventoryCashRegister(
        auth.id,
        inventory_id,
        cash_register_id,
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type
            ? (String(query.response_type) as any)
            : undefined,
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

  public removeAssingInventoryCashRegister = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;
      const { inventory_id } = req.body;

      const data = await this.use.removeAssingInventoryCashRegister(
        auth.id,
        inventory_id,
        cash_register_id,
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type
            ? (String(query.response_type) as any)
            : undefined,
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

  public removeAssingInventoryFromAllCashRegisters = async (
    req: Request,
    res: Response,
  ) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { inventory_id } = req.body;

      const data = await this.use.removeAssingInventoryFromAllCashRegisters(
        auth.id,
        inventory_id,
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type
            ? (String(query.response_type) as any)
            : undefined,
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

  public createCashRegisters = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;

      const data = await this.use.createCashRegisters(
        {
          account_id: auth.id,
          name: req.body.name,
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type
            ? (String(query.response_type) as any)
            : undefined,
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

  public updateCashRegisters = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;

      const data = await this.use.updateCashRegisters(
        auth.id,
        cash_register_id,
        {
          name: req.body.name,
          pin: req.body.pin,
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type
            ? (String(query.response_type) as any)
            : undefined,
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

  public deleteCashRegisters = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { cash_register_id } = req.params;

      const data = await this.use.deleteCashRegisters(auth.id, cash_register_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type
          ? (String(query.response_type) as any)
          : undefined,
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
}
