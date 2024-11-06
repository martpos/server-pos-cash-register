import { pickKeys } from '../../../../helpers';
import { FindDocumentMongo, PaginateAndSearchMongo } from '../../../../libs';
import {
  OptionsPaginationResponse,
  ResponseDataPagination,
  OptionsDocumentResponse,
  ResponseDataDocument,
} from '../../../../models/api-response.models';
import { responseFormatter } from '../../../../utilities';
import {
  EntityCashClosing,
  OperationOpenCash,
  RepositoryCashClosings,
  ResponseDocumentCashClosing,
  ResponsePaginateDocumentCashClosing,
} from '../../domain';
import { cashClosingModel } from '../models';

export class MongoCashClosings implements RepositoryCashClosings {
  private paginationAndSearch = new PaginateAndSearchMongo<
    EntityCashClosing,
    ResponsePaginateDocumentCashClosing
  >(cashClosingModel).paginateAndSearch;
  private findDocument = new FindDocumentMongo<EntityCashClosing, ResponseDocumentCashClosing>(
    cashClosingModel,
  ).findDocument;
  private model = cashClosingModel;

  async getCashClosingsByCashRegisterID(
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashClosing>> {
    return await this.paginationAndSearch({
      options,
      filters: { account_id, cash_register_id },
      searchFields: [
        {
          field: 'initial_cash',
          value: options?.search,
        },
        { field: 'final_cash', value: options?.search },
      ],
      messages: {
        notFound: 'Cash closings not found',
        found: 'Cash closings retrieved successfully',
        error: 'Error retrieving cash closings',
      },
    });
  }
  async getCashClosingByID(
    account_id: string,
    cash_closing_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> {
    return await this.findDocument({
      options,
      filters: { account_id, mmid: cash_closing_id },
      messages: {
        notFound: 'Cash closing not found',
        found: 'Cash closing retrieved successfully',
        error: 'Error retrieving cash closing',
      },
    });
  }
  async getCurrentCashClosingByCashRegisterID(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> {
    return await this.findDocument({
      options,
      filters: { account_id, cash_register_id },
      sort: {
        field: 'opened_at',
        order: 'desc',
      },
      messages: {
        notFound: 'No current cash closing found',
        found: 'Current cash closing retrieved successfully',
        error: 'Error retrieving current cash closing',
      },
    });
  }
  async openCashRegister(
    cash_closing_data: OperationOpenCash,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<ResponseDocumentCashClosing>) =>
      responseFormatter(response_type, res);
    try {
      const verifyIsOpenCashRegister = await this.model.findOne({
        account_id: cash_closing_data.account_id,
        cash_register_id: cash_closing_data.cash_register_id,
        closure_status: true,
      });

      if (verifyIsOpenCashRegister) {
        return rf({
          code: 400,
          data: undefined,
          is_error: false,
          message: 'Cash register is already open',
        });
      }

      const cashClosingOpened = await this.model.create(cash_closing_data);

      const allPropertiesSelect: ResponseDocumentCashClosing = {
        branch_id: cashClosingOpened.branch_id,
        employee_id: cashClosingOpened.employee_id,
        closure_status: cashClosingOpened.closure_status,
        initial_cash: cashClosingOpened.initial_cash,
        final_cash: cashClosingOpened.initial_cash,
        opened_at: cashClosingOpened.opened_at,
        closed_at: cashClosingOpened.closed_at,
        mmid: cashClosingOpened.mmid,
        cash_register_id: cashClosingOpened.cash_register_id,
      };

      const propeties = options?.select
        ? pickKeys(allPropertiesSelect, options.select as any)
        : allPropertiesSelect;

      return rf({
        code: 200,
        data: { document: propeties },
        is_error: false,
        message: 'Cash register opened successfully',
      });
    } catch (error) {
      console.log(error);
      return rf({
        code: 500,
        data: undefined,
        is_error: true,
        message: 'Unable to open cash register',
      });
    }
  }
  async closeCashRegister(
    account_id: string,
    cash_register_id: string,
    final_cash: number,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashClosing>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<ResponseDocumentCashClosing>) =>
      responseFormatter(response_type, res);
    try {
      const cashClosingClosed = await this.model
        .findOneAndUpdate(
          { account_id, cash_register_id: cash_register_id, closure_status: true },
          {
            final_cash,
            closed_at: new Date(),
            closure_status: false,
          },
          {
            new: true,
          },
        )
        .sort('-opened_at');

      if (!cashClosingClosed) {
        return rf({
          code: 404,
          data: undefined,
          is_error: false,
          message: 'Cash register is not open',
        });
      }

      return rf({
        code: 200,
        data: { document: cashClosingClosed },
        is_error: false,
        message: 'Cash register closed successfully',
      });
    } catch (error) {
      return rf({
        code: 500,
        data: undefined,
        is_error: true,
        message: 'Unable to close cash register',
      });
    }
  }
}
