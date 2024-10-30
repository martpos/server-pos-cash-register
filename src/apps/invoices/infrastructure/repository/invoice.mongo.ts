import mongoose from 'mongoose';
import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseData,
} from '../../../../models';
import { calculateInvoice, formatResponseByType, pickProperties } from '../../../../utils';
import {
  DecreaseQuantityProduct,
  InvoiceCreate,
  InvoiceDocument,
  InvoicePagination,
  InvoiceParamsSelect,
  InvoiceRepository,
  ProductCreate,
} from '../../domain';
import { invoiceModel, productSoldModel } from '../models';
import { decreaseProductsQuantityService } from '../../../../services';

export class InvoiceMongo implements InvoiceRepository {
  async updateStatusInvoice(
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    const select = [...(options?.select ?? []), '-_id'];

    const invoice = await invoiceModel
      .findOneAndUpdate(
        { account_id, mmid: invoice_id },
        { invoice_status: status, updated_at: new Date() },
        { new: true },
      )
      .select(select);

    if (!invoice) {
      return formatResponseByType(options?.response_type, {
        code: 404,
        message: 'Invoice not found.',
        data: null,
        is_error: true,
      });
    }

    return formatResponseByType(options?.response_type, {
      code: 200,
      message: 'Invoice status updated successfully.',
      data: { document: invoice },
      is_error: false,
    });
  }
  async createInvoice(
    invoice: InvoiceCreate,
    products: ProductCreate[],
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      if (products.length === 0) {
        return {
          code: 400,
          message: 'At least one product must be sold.',
          data: null,
          is_error: true,
        };
      }

      if (invoice.invoice_status === 'canceled') {
        return {
          code: 400,
          message: "can't create a cancelled invoice",
          data: null,
          is_error: true,
        };
      }

      if (invoice.invoice_status === 'unpaid') {
        return {
          code: 400,
          message: 'The invoice status must be either "paid" or "pending".',
          data: null,
          is_error: true,
        };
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
        return {
          code: 400,
          message: `The money received ${invoice.money_received} is less than the required amount ${total_money} for the invoice.`,
          data: null,
          is_error: true,
        };
      }

      if (change_given < 0) {
        return {
          code: 400,
          message: 'The change given is less than zero.',
          data: null,
          is_error: true,
        };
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
        const newInvoice = await invoiceModel.create([invoiceCalculated], { session });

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
                language: options?.language,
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

        const AllPropertiesInvoice: InvoiceDocument = {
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
        };

        const invoiceCreated = options?.select
          ? pickProperties(AllPropertiesInvoice, options.select as any)
          : AllPropertiesInvoice;

        const response = formatResponseByType(options?.response_type, {
          code: 201,
          is_error: false,
          message: 'Invoice created successfully',
          data: { document: invoiceCreated },
        });

        return response;
      } catch (error) {
        await session.abortTransaction();
        console.log(error);
        return {
          code: 500,
          message: 'Error creating invoice or products',
          is_error: true,
          data: null,
        };
      } finally {
        session.endSession();
      }
    } catch (error) {
      return {
        code: 500,
        message: 'Error creating invoice',
        is_error: true,
        data: null,
      };
    }
  }
  async getInvoicesByCashRegister(
    account_id: string,
    cash_register_id: string,
    options?: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>> {
    const sort = options?.sort ? { [options.sort]: -1 } : {};

    try {
      const invoices = await invoiceModel.paginate(
        { account_id, cash_register_id },
        {
          page: options?.page ?? 1,
          limit: options?.limit ?? 10,
          sort: sort,
          select: options?.select ? [...options.select, '-_id'] : undefined,
        },
      );

      if (!invoices) {
        return formatResponseByType(options?.response_type, {
          code: 404,
          message: 'No invoices found for this cash register',
          is_error: true,
          data: null,
        });
      }

      return formatResponseByType(options?.response_type, {
        code: 200,
        message: 'Invoices retrieved successfully',
        is_error: false,
        data: {
          pagination: {
            current_page: invoices.page,
            docs: invoices.docs,
            limit: invoices.limit,
            total_items: invoices.totalDocs,
            total_page: invoices.totalPages,
          },
        },
      });
    } catch (error) {
      return {
        code: 500,
        message: 'Error getting invoices data',
        data: null,
        is_error: true,
      };
    }
  }
  async getInvoicesByAccount(
    account_id: string,
    options?: OptionsPaginationResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<any, InvoicePagination>> {
    const sort = options?.sort ? { [options.sort]: -1 } : {};

    try {
      const invoices = await invoiceModel.paginate(
        { account_id },
        {
          page: options?.page ?? 1,
          limit: options?.limit ?? 10,
          sort: sort,
          select: options?.select ? [...options.select, '-_id'] : undefined,
        },
      );

      if (!invoices) {
        return formatResponseByType(options?.response_type, {
          code: 404,
          message: 'No invoices found for this cash register',
          is_error: true,
          data: null,
        });
      }

      return formatResponseByType(options?.response_type, {
        code: 200,
        message: 'Invoices retrieved successfully',
        is_error: false,
        data: {
          pagination: {
            current_page: invoices.page,
            docs: invoices.docs,
            limit: invoices.limit,
            total_items: invoices.totalDocs,
            total_page: invoices.totalPages,
          },
        },
      });
    } catch (error) {
      return {
        code: 500,
        message: 'Error getting invoices data',
        data: null,
        is_error: true,
      };
    }
  }
  async getInvoiceById(
    account_id: string,
    invoice_id: string,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    try {
      const select = [...(options?.select ?? []), '-_id'];
      const invoice = await invoiceModel.findOne({ account_id, mmid: invoice_id }).select(select);

      if (!invoice) {
        return formatResponseByType(options?.response_type, {
          code: 404,
          message: 'Invoice not found',
          is_error: true,
          data: null,
        });
      }

      return formatResponseByType(options?.response_type, {
        code: 200,
        message: 'Invoice retrieved successfully',
        is_error: false,
        data: {
          document: invoice,
        },
      });
    } catch (error) {
      return {
        code: 500,
        message: 'Error getting invoice data',
        data: null,
        is_error: true,
      };
    }
  }
}
