import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../models/api-response.models';
import {
  InvoiceRepository,
  InvoiceValue,
  OperationCreateInvoice,
  ProductCreate,
  ResponseDocumenInvoice,
  ResponsePaginationDocumentInvoice,
} from '../domain';

export class InvoiceUseCases {
  constructor(private readonly use: InvoiceRepository) {}

  public getInvoicesByCashRegister = async (
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>> => {
    const invoices = await this.use.getInvoicesByCashRegister(
      account_id,
      cash_register_id,
      options,
    );
    return invoices;
  };

  public getInvoicesByAccount = async (
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>> => {
    const invoices = await this.use.getInvoicesByAccount(account_id, options);
    return invoices;
  };

  public getInvoiceById = async (
    account_id: string,
    invoice_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> => {
    const invoice = await this.use.getInvoiceById(account_id, invoice_id, options);
    return invoice;
  };

  public updateStatusInvoice = async (
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> => {
    const invoice = await this.use.updateStatusInvoice(account_id, invoice_id, status, options);
    return invoice;
  };

  public createInvoice = async (
    invoice: OperationCreateInvoice,
    products: ProductCreate[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> => {
    const value = new InvoiceValue(invoice);
    const newInvoice = await this.use.createInvoice(value, products, options);
    return newInvoice;
  };
}
