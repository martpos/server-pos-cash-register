import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../../models/api-response.models';
import { ProductCreate } from '../product_sold';
import {
  OperationCreateInvoice,
  ResponseDocumenInvoice,
  ResponsePaginationDocumentInvoice,
} from './invoices.entity';

export interface InvoiceRepository {
  createInvoice(
    invoice: OperationCreateInvoice,
    products: ProductCreate[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>>;
  updateStatusInvoice(
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>>;
  getInvoicesByCashRegister(
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>>;
  getInvoicesByAccount(
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>>;
  getInvoiceById(
    account_id: string,
    invoice_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>>;
}
