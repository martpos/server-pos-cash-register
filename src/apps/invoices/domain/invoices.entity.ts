export enum InvoiceStatus {
  Paid = 'paid',
  Unpaid = 'unpaid',
  Pending = 'pending',
  Canceled = 'canceled',
}

export enum PaymentMethod {
  Cash = 'cash',
  CreditCard = 'credit card',
  DebitCard = 'debit card',
  BankTransfer = 'bank transfer',
}

export interface Discount {
  discount_code?: string;
  discount_amount: number;
}

export interface Address {
  street?: string;
  city: string;
  country: string;
}

export interface Customer {
  customer_id: string;
  name: string;
  identification_number?: string;
  email?: string;
  phone?: string;
}

export interface InvoiceEntity {
  mmid: string;
  ref: string;
  invoice_number: string;
  issue_date: Date;
  total_money: number;
  money_received: number;
  change_given: number;
  payment_method: PaymentMethod;
  total_items: number;
  invoice_status: InvoiceStatus;
  created_by: string;
  customer: Customer | null;
  billing_address: Address | null;
  discounts: Discount | null;
}

export type InvoiceDoc = Partial<Omit<InvoiceEntity, 'due_date' | 'profits' | 'ref'>>;

export type InvoicePagination = Pick<
  InvoiceEntity,
  'total_items' | 'total_money' | 'invoice_number' | 'mmid' | 'invoice_status' | 'issue_date'
>;

export type InvoiceCreate = Pick<
  InvoiceEntity,
  | 'total_money'
  | 'money_received'
  | 'change_given'
  | 'invoice_status'
  | 'payment_method'
  | 'total_items'
  | 'discounts'
  | 'customer'
  | 'billing_address'
  | 'created_by'
>;
