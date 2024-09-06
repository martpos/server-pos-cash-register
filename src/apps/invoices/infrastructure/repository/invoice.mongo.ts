import { OptionsDocumentResponse, OptionsPaginationResponse, ResponseData } from '../../../../models';
import { formatResponseByType, pickProperties } from '../../../../utils';
import {
  InvoiceCreate,
  InvoiceDocument,
  InvoicePagination,
  InvoiceParamsSelect,
  InvoiceRepository,
  InvoiceStatus,
  ProductSoldEntity,
} from '../../domain';
import { invoiceModel } from '../models';

function calculateInvoice(products: ProductSoldEntity[], money_received: number, invoice_status: InvoiceStatus) {
  const total_money = products.reduce((acc, product) => acc + product.final_price * product.quantity, 0);
  const total_items = products.reduce((acc, product) => acc + product.quantity, 0);
  const change_given = money_received > total_money ? money_received - total_money : 0;

  const roundToTwoDecimals = (value: number) => Math.round(value * 100) / 100;

  const profit = roundToTwoDecimals(
    products.reduce((acc, product) => acc + (product.final_price - product.initial_price) * product.quantity, 0),
  );

  let losses = 0;

  if (invoice_status === 'pending' || invoice_status === 'paid') {
    if (profit < 0) {
      losses = -profit;
    }
    if (profit < 0 && money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
    if (money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
  }

  return {
    total_money: roundToTwoDecimals(total_money),
    money_received: roundToTwoDecimals(money_received),
    change_given: roundToTwoDecimals(change_given),
    total_items: total_items,
    profit: profit < 0 ? 0 : profit,
    losses: roundToTwoDecimals(losses),
  };
}

export class InvoiceMongo implements InvoiceRepository {
  async updateStatusInvoice(
    account_id: string,
    invoice_id: string,
    status: 'unpaid' | 'canceled',
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    const select = [...(options?.select ?? []), '-_id'];

    const invoice = await invoiceModel
      .findOneAndUpdate({ account_id, mmid: invoice_id }, { invoice_status: status }, { new: true })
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
    products: ProductSoldEntity[],
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    try {
      const { change_given, money_received, profit, total_items, total_money, losses } = calculateInvoice(
        products,
        invoice.money_received,
        invoice.invoice_status,
      );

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
      };

      const newInvoice = await invoiceModel.create(invoiceCalculated);

      const AllProperties: InvoiceDocument = {
        mmid: newInvoice.mmid,
        invoice_number: newInvoice.invoice_number,
        issue_date: newInvoice.issue_date,
        total_money: newInvoice.total_money,
        money_received: newInvoice.money_received,
        change_given: newInvoice.change_given,
        payment_method: newInvoice.payment_method,
        invoice_status: newInvoice.invoice_status,
        total_items: newInvoice.total_items,
        billing_address: newInvoice.billing_address,
        customer: newInvoice.customer,
        discounts: newInvoice.discounts,
        account_id: newInvoice.account_id,
        branch_id: newInvoice.branch_id,
        business_id: newInvoice.business_id,
        cash_register_id: newInvoice.cash_register_id,
        employee_id: newInvoice.employee_id,
        profit: newInvoice.profit,
        losses: newInvoice.losses,
      };

      const doc = options?.select ? pickProperties(AllProperties, options.select) : AllProperties;

      const response = formatResponseByType(options?.response_type, {
        code: 201,
        is_error: false,
        message: 'Invoice created successfully',
        data: { document: doc },
      });

      return response;
    } catch (error) {
      console.error('Error creating invoice:', error);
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
