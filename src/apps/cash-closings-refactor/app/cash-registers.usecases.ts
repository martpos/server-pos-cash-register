import {
  OptionsPaginationResponse,
  ResponseDataPagination,
  ResponseDataDocument,
  OptionsDocumentResponse,
} from '../../../models/api-response.models';
import {
  RepositoryCashClosings,
  ResponsePaginateDocumentCashClosing,
  ResponseDocumentCashClosing,
  EntityCashClosing,
  ValueCashClosing,
} from '../domain';

export class UseCasesCashClosing {
  constructor(private readonly repository: RepositoryCashClosings) {}

  public getCashClosingsByCashRegisterID = async (
    account_id: string,
    cash_register_id: string,
    options?: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashClosing>> => {
    return await this.repository.getCashClosingsByCashRegisterID(
      account_id,
      cash_register_id,
      options,
    );
  };

  public getCashClosingByID = async (
    account_id: string,
    cash_closing_id: string,
    options?: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> => {
    return await this.repository.getCashClosingByID(account_id, cash_closing_id, options);
  };

  public getCurrentCashClosingByCashRegisterID = async (
    account_id: string,
    cash_register_id: string,
    options?: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> => {
    return await this.repository.getCurrentCashClosingByCashRegisterID(
      account_id,
      cash_register_id,
      options,
    );
  };

  public openCashRegister = async (
    cash_closing_data: EntityCashClosing,
    options?: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> => {
    const value = new ValueCashClosing(cash_closing_data);
    return await this.repository.openCashRegister(value, options);
  };

  public closeCashRegister = async (
    account_id: string,
    cash_register_id: string,
    final_cash: number,
    options?: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> => {
    return await this.repository.closeCashRegister(
      account_id,
      cash_register_id,
      final_cash,
      options,
    );
  };
}
