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
  created_by: string;
  customer: Customer | null;
  billing_address: Address | null;
  discounts: Discount | null;

  constructor(data: InvoiceCreate) {
    this.invoice_number = mid({ prefix: 'inv_', length: 32, charactersSet: 'numbers' });
    this.issue_date = new Date();
    this.ref = mid({ prefix: 'ref_', length: 32 });
    this.total_money = data.total_money;
    this.money_received = data.money_received;
    this.change_given = data.change_given;
    this.payment_method = data.payment_method;
    this.total_items = data.total_items;
    this.invoice_status = data.invoice_status;
    this.mmid = mid({ length: 6, charactersSet: 'numbers' });
    this.created_by = data.created_by;
    this.customer = data.customer;
    this.billing_address = data.billing_address;
    this.discounts = data.discounts;
  }
}
