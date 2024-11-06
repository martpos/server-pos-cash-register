import mongoose from 'mongoose';
import { calculateInvoice, pickProperties } from '../../../../utils';
import {
  DecreaseQuantityProduct,
  InvoiceCreate,
  InvoiceEntity,
  InvoiceRepository,
  ProductCreate,
  ResponseDocumenInvoice,
  ResponsePaginationDocumentInvoice,
} from '../../domain';
import { invoiceModel, productSoldModel } from '../models';
import { decreaseProductsQuantityService } from '../../../../services';
import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../../models/api-response.models';
import { responseFormatter } from '../../../../utilities';
import { FindDocumentMongo, PaginateAndSearchMongo } from '../../../../libs';

export class InvoiceMongo implements InvoiceRepository {
  private paginationAndSearch = new PaginateAndSearchMongo<
    InvoiceEntity,
    ResponsePaginationDocumentInvoice
  >(invoiceModel).paginateAndSearch;
  private findDocument = new FindDocumentMongo<InvoiceEntity, ResponseDocumenInvoice>(invoiceModel)
    .findDocument;
  private model = invoiceModel;

  async getInvoicesByAccount(
    account_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>> {
    return await this.paginationAndSearch({
      options,
      filters: { account_id },
      searchFields: [{ field: 'invoice_number', value: options?.search }],
      messages: {
        error: 'Error getting invoices data',
        found: 'Invoices retrieved successfully',
        notFound: 'No invoices found for this cash register',
      },
    });
  }

  async updateStatusInvoice(
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> {
    const select = [...(options?.select ?? []), '-_id'];
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<ResponseDocumenInvoice>) =>
      responseFormatter(response_type, res);

    try {
      const invoice = await this.model
        .findOneAndUpdate(
          { account_id, mmid: invoice_id },
          { invoice_status: status, updated_at: new Date() },
          { new: true },
        )
        .select(select);

      if (!invoice) {
        return rf({
          code: 404,
          message: 'Invoice not found.',
          data: undefined,
          is_error: true,
        });
      }

      return rf({
        code: 200,
        message: 'Invoice status updated successfully.',
        data: { document: invoice },
        is_error: false,
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Unable to update invoice status.',
        data: undefined,
        is_error: true,
      });
    }
  }
  async createInvoice(
    invoice: InvoiceCreate,
    products: ProductCreate[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<ResponseDocumenInvoice>) =>
      responseFormatter(response_type, res);

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      if (products.length === 0) {
        return rf({
          code: 400,
          message: 'At least one product must be sold.',
          data: undefined,
          is_error: true,
        });
      }

      if (invoice.invoice_status === 'canceled') {
        return rf({
          code: 400,
          message: "can't create a cancelled invoice",
          data: undefined,
          is_error: true,
        });
      }

      if (invoice.invoice_status === 'unpaid') {
        return rf({
          code: 400,
          message: 'The invoice status must be either "paid" or "pending".',
          data: undefined,
          is_error: true,
        });
      }

      const {
        change_given,
        money_received,
        profit,
        total_items,
        total_money,
        losses,
        profit_plus_taxes,
        subtotal,
        taxes_amount,
      } = calculateInvoice(products, invoice.money_received, invoice.invoice_status);

      if (
        (invoice.invoice_status === 'paid' && money_received < total_money) ||
        (invoice.invoice_status === 'pending' && money_received < 0)
      ) {
        return rf({
          code: 400,
          message: `The money received ${invoice.money_received} is less than the required amount ${total_money} for the invoice.`,
          data: undefined,
          is_error: true,
        });
      }

      if (change_given < 0) {
        return rf({
          code: 400,
          message: 'The change given is less than zero.',
          data: undefined,
          is_error: true,
        });
      }

      const invoiceCalculated: InvoiceCreate = {
        ...invoice,
        total_money,
        money_received,
        change_given,
        total_items,
        profit,
        losses,
        profit_plus_taxes,
        subtotal,
        taxes_amount,
      };

      try {
        const newInvoice = await this.model.create([invoiceCalculated], { session });

        const productsSoldData = products.map((product) => ({
          ...product,
          invoice_id: newInvoice[0].mmid,
        }));

        await productSoldModel.insertMany(productsSoldData, { session, ordered: false });

        const decreaseQuantityProduct: DecreaseQuantityProduct[] = products.map((product) => {
          return {
            mmid: product.mmid,
            decrease_quantity: product.quantity,
          };
        });

        const decreaseProductsQuantityWithRetry = async (): Promise<void> => {
          let retries = 3;
          for (let attempt = 1; attempt <= retries; attempt++) {
            try {
              await decreaseProductsQuantityService(decreaseQuantityProduct, {
                language: options.language,
                translations: options.translations,
                response_type: 'code',
              });
              return;
            } catch (error: any) {
              if (attempt === retries) {
                throw new Error(
                  `Error while trying to decrease products quantity: ${error.message}`,
                );
              }
              await new Promise((resolve) => setTimeout(resolve, 500));
            }
          }
        };

        await decreaseProductsQuantityWithRetry();

        await session.commitTransaction();

        const AllPropertiesInvoice: ResponseDocumenInvoice = {
          mmid: newInvoice[0].mmid,
          invoice_number: newInvoice[0].invoice_number,
          issue_date: newInvoice[0].issue_date,
          total_money: newInvoice[0].total_money,
          money_received: newInvoice[0].money_received,
          change_given: newInvoice[0].change_given,
          payment_method: newInvoice[0].payment_method,
          invoice_status: newInvoice[0].invoice_status,
          total_items: newInvoice[0].total_items,
          billing_address: newInvoice[0].billing_address,
          customer: newInvoice[0].customer,
          discounts: newInvoice[0].discounts,
          account_id: newInvoice[0].account_id,
          branch_id: newInvoice[0].branch_id,
          business_id: newInvoice[0].business_id,
          cash_register_id: newInvoice[0].cash_register_id,
          employee_id: newInvoice[0].employee_id,
          profit: newInvoice[0].profit,
          losses: newInvoice[0].losses,
          cash_closing_id: newInvoice[0].cash_closing_id,
          profit_plus_taxes: newInvoice[0].profit_plus_taxes,
          subtotal: newInvoice[0].subtotal,
          taxes_amount: newInvoice[0].taxes_amount,
          created_at: newInvoice[0].created_at,
          updated_at: newInvoice[0].updated_at,
        };

        const invoiceCreated = options?.select
          ? pickProperties(AllPropertiesInvoice, options.select as any)
          : AllPropertiesInvoice;

        return rf({
          code: 201,
          is_error: false,
          message: 'Invoice created successfully',
          data: { document: invoiceCreated },
        });
      } catch (error) {
        await session.abortTransaction();
        console.log(error);
        return rf({
          code: 500,
          message: 'Error creating invoice or products',
          is_error: true,
          data: undefined,
        });
      } finally {
        session.endSession();
      }
    } catch (error) {
      return rf({
        code: 500,
        message: 'Error creating invoice',
        is_error: true,
        data: undefined,
      });
    }
  }
  async getInvoicesByCashRegister(
    account_id: string,
    cash_register_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<ResponsePaginationDocumentInvoice>> {
    return await this.paginationAndSearch({
      options,
      filters: { account_id, cash_register_id },
      searchFields: [{ field: 'invoice_number', value: options?.search }],
      messages: {
        error: 'Error getting invoices data',
        found: 'Invoices retrieved successfully',
        notFound: 'No invoices found for this cash register',
      },
    });
  }

  async getInvoiceById(
    account_id: string,
    invoice_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<ResponseDocumenInvoice>> {
    return await this.findDocument({
      options,
      filters: { account_id, mmid: invoice_id },
      messages: {
        notFound: 'Invoice not found',
        found: 'Invoice retrieved successfully',
        error: 'Error retrieving invoice',
      },
    });
  }
}
