import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../models/api-response.models';
import {
  OperationCreateCashRegisters,
  OperationUpdateCashRegisters,
  RepositoryCashRegisters,
  ResponseDocumentCashRegisters,
  ResponseDocumentUpdatedManyCashRegisters,
  ResponsePaginateDocumentCashRegisters,
  ValueCashRegisters,
} from '../domain';

export class UseCasesCashRegisters {
  constructor(private readonly use: RepositoryCashRegisters) {}

  public getCashRegisters = async (
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashRegisters>> => {
    return await this.use.getCashRegisters(account_id, options);
  };

  public getACashRegister = async (
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> => {
    return await this.use.getACashRegister(account_id, cash_register_id, options);
  };

  public assingInventoryCashRegister = async (
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> => {
    return await this.use.assingInventoryCashRegister(account_id, inventory_id, cash_register_id, options);
  };

  public removeAssingInventoryCashRegister = async (
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> => {
    return await this.use.removeAssingInventoryCashRegister(account_id, inventory_id, cash_register_id, options);
  };

  public removeAssingInventoryFromAllCashRegisters = async (
    account_id: string,
    inventory_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentUpdatedManyCashRegisters>> => {
    return await this.use.removeAssingInventoryFromAllCashRegisters(account_id, inventory_id, options);
  };

  public createCashRegisters = async (
    cash_register_data: OperationCreateCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> => {
    const value = new ValueCashRegisters(cash_register_data);
    return await this.use.createCashRegisters(value, options);
  };

  public updateCashRegisters = async (
    account_id: string,
    cash_register_id: string,
    cash_register_data: OperationUpdateCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<any> => {
    return await this.use.updateCashRegisters(account_id, cash_register_id, cash_register_data, options);
  };

  public deleteCashRegisters = async (
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> => {
    return await this.use.deleteCashRegisters(account_id, cash_register_id, options);
  };
}
