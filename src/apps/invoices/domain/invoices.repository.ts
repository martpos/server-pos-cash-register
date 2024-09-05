import { OptionsDocumentResponse, OptionsPaginationResponse, ResponseData } from '../../../models';
import { InvoiceCreate, InvoiceDocument, InvoicePagination, InvoiceParamsSelect } from './invoices.entity';

export interface InvoiceRepository {
  createInvoice(
    invoice: InvoiceCreate,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
  getInvoicesByCashRegister(
    account_id: string,
    cash_register_id: string,
    options?: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoicesByAccount(
    account_id: string,
    options?: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoiceById(
    account_id: string,
    invoice_id: string,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
}
