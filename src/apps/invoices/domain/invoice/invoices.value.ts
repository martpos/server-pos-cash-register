import {
  Address,
  Customer,
  Discount,
  InvoiceCreate,
  InvoiceEntity,
  InvoiceStatus,
  PaymentMethod,
} from './invoices.entity';
import { mid } from '@mart-dev/id';

export class InvoiceValue implements InvoiceEntity {
  invoice_number: string;
  issue_date: Date;
  ref: string;
  total_money: number;
  money_received: number;
  change_given: number;
  payment_method: PaymentMethod;
  total_items: number;
  invoice_status: InvoiceStatus;
  mmid: string;
  customer: Customer | null;
  billing_address: Address | null;
  discounts: Discount | null;
  branch_id: string | null;
  employee_id: string | null;
  business_id: string | null;
  cash_closing_id: string;
  cash_register_id: string;
  account_id: string;
  profit: number;
  losses: number;
  profit_plus_taxes: number;
  taxes_amount: number;
  subtotal: number;
  created_at: Date;
  updated_at: Date;

  constructor(data: InvoiceCreate) {
    this.invoice_number = mid({ length: 22, charactersSet: 'numbers' });
    this.issue_date = new Date();
    this.ref = mid({ prefix: 'ref_', length: 32 });
    this.total_money = data.total_money;
    this.cash_register_id = data.cash_register_id;
    this.cash_closing_id = data.cash_closing_id;
    this.money_received = data.money_received;
    this.change_given = data.change_given;
    this.payment_method = data.payment_method;
    this.losses = data.losses;
    this.profit = data.profit;
    this.profit_plus_taxes = data.profit_plus_taxes;
    this.taxes_amount = data.taxes_amount;
    this.subtotal = data.subtotal;
    this.branch_id = data.branch_id || null;
    this.business_id = data.business_id || null;
    this.total_items = data.total_items;
    this.employee_id = data.employee_id || null;
    this.invoice_status = data.invoice_status;
    this.mmid = mid({ prefix: 'inv_', length: 32 });
    this.account_id = data.account_id;
    this.customer = data.customer;
    this.billing_address = data.billing_address;
    this.discounts = data.discounts;
    this.created_at = new Date();
    this.updated_at = new Date();
  }
}
