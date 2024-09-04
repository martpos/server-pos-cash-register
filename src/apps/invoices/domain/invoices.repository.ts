import { OptionsResponse, ResponseData } from '../../../models';
import { InvoiceCreate, InvoiceDoc, InvoicePagination } from './invoices.entity';

export interface InvoiceRepository {
  createInvoice(invoice: InvoiceCreate, options?: OptionsResponse): Promise<ResponseData<InvoiceDoc>>;
  getInvoicesByCashRegister(
    created_by: string,
    cash_register_id: string,
    options?: OptionsResponse,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoicesByAccount(created_by: string, options?: OptionsResponse): Promise<ResponseData<any, InvoicePagination>>;
  getInvoiceById(created_by: string, invoice_id: string, options?: OptionsResponse): Promise<ResponseData<InvoiceDoc>>;
}
