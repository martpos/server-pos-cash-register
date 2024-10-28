import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../models/api-response.models';
import {
  EntityCashRegisters,
  OperationUpdateCashRegisters,
  ResponseDocumentCashRegisters,
  ResponseDocumentUpdatedManyCashRegisters,
  ResponsePaginateDocumentCashRegisters,
} from './cash-registers.entity';

export interface RepositoryCashRegisters {
  getCashRegisters(
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashRegisters>>;
  getACashRegister(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>>;
  assingInventoryCashRegister(
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>>;
  removeAssingInventoryCashRegister(
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>>;
  removeAssingInventoryFromAllCashRegisters(
    account_id: string,
    inventory_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentUpdatedManyCashRegisters>>;
  createCashRegisters(
    cash_register_data: EntityCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>>;
  updateCashRegisters(
    account_id: string,
    cash_register_id: string,
    cash_register_data: OperationUpdateCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<any>;
  deleteCashRegisters(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>>;
}
