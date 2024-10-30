import { Request, Response } from 'express';
import { InvoiceUseCases } from '../../app';

export class InvoiceControllers {
  constructor(private use: InvoiceUseCases) {}

  public getInvoicesByCashRegister = async (req: Request, res: Response) => {
    const auth = req.auth;
    const query = req.query;
    const lang = req.lang;
    const translations = req.translations;
    const { cash_register_id } = req.params;

    try {
      const data = await this.use.getInvoicesByCashRegister(auth.id, cash_register_id, {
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

  public getInvoicesByAccount = async (req: Request, res: Response) => {
    const auth = req.auth;
    const query = req.query;
    const lang = req.lang;
    const translations = req.translations;

    try {
      const data = await this.use.getInvoicesByAccount(auth.id, {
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

  public getInvoiceById = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const lang = req.lang;
    const query = req.query;
    const { invoice_id } = req.params;

    try {
      const data = await this.use.getInvoiceById(auth.id, invoice_id, {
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

  public createInvoice = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const lang = req.lang;
    const query = req.query;

    try {
      const data = await this.use.createInvoice(
        { ...req.body, account_id: auth.id },
        req.body.products_sold,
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

  public updateStatusInvoice = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const lang = req.lang;
    const query = req.query;
    const { invoice_id } = req.params;

    try {
      const data = await this.use.updateStatusInvoice(
        auth.id,
        invoice_id,
        req.body.invoice_status,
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
