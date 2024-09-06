import { Request, Response } from 'express';
import { InvoiceUseCases } from '../../app';

export class InvoiceControllers {
  constructor(private use: InvoiceUseCases) {}

  public getInvoicesByCashRegister = async (req: Request, res: Response) => {
    const { auth, params, query } = req;
    const data = await this.use.getInvoicesByCashRegister(auth.id, params.cash_register_id, {
      page: query.page ? Number(query.page) : undefined,
      limit: query.limit ? Number(query.limit) : undefined,
      sort: query.sort ? String(query.sort) : undefined,
      response_type: query.response_type ? String(query.response_type) : undefined,
      select: String(query.select).split(',') as any,
    });
    return res.status(data.code).json(data);
  };

  public getInvoicesByAccount = async (req: Request, res: Response) => {
    const { auth, query } = req;
    const data = await this.use.getInvoicesByAccount(auth.id, {
      page: query.page ? Number(query.page) : undefined,
      limit: query.limit ? Number(query.limit) : undefined,
      sort: query.sort ? String(query.sort) : undefined,
      response_type: query.response_type ? String(query.response_type) : undefined,
      select: String(query.select).split(',') as any,
    });
    return res.status(data.code).json(data);
  };

  public getInvoiceById = async (req: Request, res: Response) => {
    const { auth, params, query } = req;
    const data = await this.use.getInvoiceById(auth.id, params.invoice_id, {
      response_type: query.response_type ? String(query.response_type) : undefined,
      select: String(query.select).split(',') as any,
    });
    return res.status(data.code).json(data);
  };

  public createInvoice = async (req: Request, res: Response) => {
    const { auth, body, query } = req;
    const data = await this.use.createInvoice(
      {
        ...body,
        account_id: auth.id,
      },
      body.products,
      {
        response_type: query.response_type ? String(query.response_type) : undefined,
        select: (query.select ? String(query.select).split(',') : undefined) as any,
      },
    );
    return res.status(data.code).json(data);
  };

  public updateStatusInvoice = async (req: Request, res: Response) => {
    const { auth, params, query, body } = req;
    const data = await this.use.updateStatusInvoice(auth.id, params.invoice_id, body.invoice_status, {
      response_type: query.response_type ? String(query.response_type) : undefined,
      select: (query.select ? String(query.select).split(',') : undefined) as any,
    });
    return res.status(data.code).json(data);
  };
}
