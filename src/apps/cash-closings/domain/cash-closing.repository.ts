import {
  ResponseDataPagination,
  OptionsPaginationResponse,
  ResponseDataDocument,
  OptionsDocumentResponse,
} from '../../../models/api-response.models';
import {
  OperationOpenCash,
  ResponseDocumentCashClosing,
  ResponsePaginateDocumentCashClosing,
} from './cash-closing.entity';

export interface RepositoryCashClosings {
  getCashClosingsByCashRegisterID(
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashClosing>>;
  getCashClosingByID(
    account_id: string,
    cash_closing_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>>;
  getCurrentCashClosingByCashRegisterID(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>>;
  openCashRegister(
    cash_closing_data: OperationOpenCash,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>>;
  closeCashRegister(
    account_id: string,
    cash_register_id: string,
    final_cash: number,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>>;
}
