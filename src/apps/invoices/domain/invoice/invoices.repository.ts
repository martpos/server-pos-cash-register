import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseData,
} from '../../../../models';
import { ProductCreate } from '../product_sold';
import {
  InvoiceCreate,
  InvoiceDocument,
  InvoicePagination,
  InvoiceParamsSelect,
} from './invoices.entity';

export interface InvoiceRepository {
  createInvoice(
    invoice: InvoiceCreate,
    products: ProductCreate[],
    options: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
  updateStatusInvoice(
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
  getInvoicesByCashRegister(
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoicesByAccount(
    account_id: string,
    options: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>>;
  getInvoiceById(
    account_id: string,
    invoice_id: string,
    options: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>>;
}
