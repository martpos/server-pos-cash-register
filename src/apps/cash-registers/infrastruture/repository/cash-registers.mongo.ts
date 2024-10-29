import { pickKeys } from '../../../../helpers';
import { FindDocumentMongo, PaginateAndSearchMongo } from '../../../../libs';
import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../../models/api-response.models';
import { responseFormatter } from '../../../../utilities';
import {
  EntityCashRegisters,
  OperationUpdateCashRegisters,
  RepositoryCashRegisters,
  ResponseDocumentCashRegisters,
  ResponseDocumentUpdatedManyCashRegisters,
  ResponsePaginateDocumentCashRegisters,
} from '../../domain';
import { cashRegisterModel } from '../models';

export class MongoCashRegisters implements RepositoryCashRegisters {
  private paginationAndSearch = new PaginateAndSearchMongo<
    EntityCashRegisters,
    ResponsePaginateDocumentCashRegisters
  >(cashRegisterModel).paginateAndSearch;
  private findDocument = new FindDocumentMongo<
    EntityCashRegisters,
    ResponseDocumentCashRegisters
  >(cashRegisterModel).findDocument;
  private model = cashRegisterModel;

  async getCashRegisters(
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginateDocumentCashRegisters>> {
    return await this.paginationAndSearch({
      options,
      filters: { account_id },
      searchFields: [{ field: 'name', value: options.search }],
      messages: {
        notFound: 'No cash registers found',
        found: 'Cash registers retrieved successfully',
        error: 'Unable to retrieve cash registers',
      },
    });
  }

  async getACashRegister(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> {
    return await this.findDocument({
      options,
      filters: { account_id, mmid: cash_register_id },
      messages: {
        notFound: 'Cash register not found',
        found: 'Cash register retrieved successfully',
        error: 'Unable to retrieve cash register',
      },
    });
  }

  async assingInventoryCashRegister(
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select)
      ? [...options.select, '-account_id', '-_id']
      : ['-account_id', '-_id'];
    const rf = (res: ResponseDataDocument<ResponseDocumentCashRegisters>) =>
      responseFormatter(response_type, res);

    try {
      const cashRegister = await this.model
        .findOneAndUpdate(
          { account_id, mmid: cash_register_id },
          { $addToSet: { inventories: inventory_id } },
          { new: true },
        )
        .select(select);

      if (!cashRegister) {
        return rf({
          code: 404,
          message: 'Cash register not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Inventory assigned successfully',
        is_error: false,
        data: {
          document: cashRegister,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to assign inventory',
        is_error: true,
        data: undefined,
      });
    }
  }

  async removeAssingInventoryCashRegister(
    account_id: string,
    inventory_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select)
      ? [...options.select, '-account_id', '-_id']
      : ['-account_id', '-_id'];
    const rf = (res: ResponseDataDocument<ResponseDocumentCashRegisters>) =>
      responseFormatter(response_type, res);

    try {
      const cashRegister = await this.model
        .findOneAndUpdate(
          { account_id, mmid: cash_register_id },
          { $pull: { inventories: inventory_id } },
          { new: true },
        )
        .select(select);

      if (!cashRegister) {
        return rf({
          code: 404,
          message: 'Cash register not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Inventory removed successfully',
        is_error: false,
        data: {
          document: cashRegister,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to remove inventory',
        is_error: true,
        data: undefined,
      });
    }
  }

  async removeAssingInventoryFromAllCashRegisters(
    account_id: string,
    inventory_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentUpdatedManyCashRegisters>> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select) ? [...options.select] : [];
    const rf = (res: ResponseDataDocument<ResponseDocumentUpdatedManyCashRegisters>) =>
      responseFormatter(response_type, res);

    try {
      const cashRegister = await this.model
        .updateMany({ account_id }, { $pull: { inventories: inventory_id } })
        .select(select);

      if (!cashRegister) {
        return rf({
          code: 404,
          message: 'No cash registers found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Inventory removed successfully',
        is_error: false,
        data: {
          document: {
            acknowledged: cashRegister.acknowledged,
            matched_count: cashRegister.matchedCount,
            modified_count: cashRegister.modifiedCount,
            upserted_count: cashRegister.upsertedCount,
          },
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to removed inventory',
        is_error: true,
        data: undefined,
      });
    }
  }

  async createCashRegisters(
    cash_register_data: EntityCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<ResponseDocumentCashRegisters>) =>
      responseFormatter(response_type, res);
    try {
      const cashRegisterCreated = await this.model.create(cash_register_data);

      const allPropertiesSelect: ResponseDocumentCashRegisters = {
        name: cashRegisterCreated.name,
        created_at: cashRegisterCreated.created_at,
        inventories: cashRegisterCreated.inventories,
        mmid: cashRegisterCreated.mmid,
        pin: cashRegisterCreated.pin,
        updated_at: cashRegisterCreated.updated_at,
      };

      const propeties = options?.select
        ? pickKeys(allPropertiesSelect, options.select as any)
        : allPropertiesSelect;

      return rf({
        code: 201,
        data: { document: propeties },
        is_error: false,
        message: 'Cash register created',
      });
    } catch (error) {
      return rf({
        code: 500,
        data: undefined,
        is_error: true,
        message: 'Unable to create cash register',
      });
    }
  }

  async updateCashRegisters(
    account_id: string,
    cash_register_id: string,
    cash_register_data: OperationUpdateCashRegisters,
    options: OptionsDocumentResponse,
  ): Promise<any> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select)
      ? [...options.select, '-account_id', '-_id']
      : ['-_id', '-account_id'];
    const rf = (res: ResponseDataDocument<ResponseDocumentCashRegisters>) =>
      responseFormatter(response_type, res);

    try {
      const cashRegister = await this.model
        .findOneAndUpdate(
          { account_id, mmid: cash_register_id },
          { name: cash_register_data.name, pin: cash_register_data.pin },
          { new: true },
        )
        .select(select);

      if (!cashRegister) {
        return rf({
          code: 404,
          message: 'Cash register not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Cash register updated successfully',
        is_error: false,
        data: {
          document: cashRegister,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to update cash register',
        is_error: true,
        data: undefined,
      });
    }
  }

  async deleteCashRegisters(
    account_id: string,
    cash_register_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumentCashRegisters>> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select)
      ? [...options.select, '-account_id', '-_id']
      : ['-account_id', '-_id'];
    const rf = (res: ResponseDataDocument<ResponseDocumentCashRegisters>) =>
      responseFormatter(response_type, res);

    try {
      const cashRegister = await this.model
        .findOneAndDelete({ account_id, mmid: cash_register_id }, { new: true })
        .select(select);

      if (!cashRegister) {
        return rf({
          code: 404,
          message: 'Cash register not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Cash register deleted successfully',
        is_error: false,
        data: {
          document: cashRegister,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to delete cash register',
        is_error: true,
        data: undefined,
      });
    }
  }
}
