import { OptionsDocumentResponse, OptionsPaginationResponse, ResponseData } from '../../../models';
import {
  InvoiceCreate,
  InvoiceDocument,
  InvoicePagination,
  InvoiceParamsSort,
  InvoiceParamsSelect,
} from './invoices.entity';

export interface InvoiceRepository {
  createInvoice(
    invoice: InvoiceCreate,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
  getInvoicesByCashRegister(
    created_by: string,
    cash_register_id: string,
    options?: OptionsPaginationResponse<InvoiceParamsSort, InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoicesByAccount(
    created_by: string,
    options?: OptionsPaginationResponse<InvoiceParamsSort, InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoiceById(
    created_by: string,
    invoice_id: string,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
}
