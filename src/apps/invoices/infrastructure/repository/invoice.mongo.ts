import { OptionsDocumentResponse, OptionsPaginationResponse, ResponseData } from '../../../../models';
import { formatResponseByType, pickProperties } from '../../../../utils';
import {
  InvoiceCreate,
  InvoiceDocument,
  InvoicePagination,
  InvoiceParamsSelect,
  InvoiceRepository,
} from '../../domain';
import { invoiceModel } from '../models';

export class InvoiceMongo implements InvoiceRepository {
  async createInvoice(
    invoice: InvoiceCreate,
    options?: OptionsDocumentResponse<InvoiceParamsSelect>,
  ): Promise<ResponseData<InvoiceDocument>> {
    try {
      const newInvoice = await invoiceModel.create(invoice);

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
      };

      const doc = pickProperties(AllProperties, options?.select);
      const response = formatResponseByType(options?.response_type, {
        code: 201,
        is_error: false,
        message: 'Invoice created successfully',
        data: { document: doc },
      });

      return response;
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
      const invoice = await invoiceModel
        .findOne({ account_id, mmid: invoice_id })
        .select([...(options?.select ?? []), '-_id']);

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
