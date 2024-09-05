type Pagination = 'total_items' | 'total_money' | 'invoice_number' | 'mmid' | 'invoice_status' | 'issue_date';

type Create =
  | 'total_money'
  | 'money_received'
  | 'change_given'
  | 'invoice_status'
  | 'payment_method'
  | 'total_items'
  | 'discounts'
  | 'customer'
  | 'billing_address'
  | 'account_id'
  | 'employee_id'
  | 'branch_id'
  | 'business_id'
  | 'profit'
  | 'losses'
  | 'cash_register_id';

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
  customer: Customer | null;
  billing_address: Address | null;
  discounts: Discount | null;
  cash_register_id: string;
  branch_id: string | null;
  employee_id: string | null;
  business_id: string | null;
  profit: number;
  losses: number;
  account_id: string;
}

export type InvoiceCreate = Pick<InvoiceEntity, Create>;

export type InvoiceDocument = Partial<Omit<InvoiceEntity, 'due_date' | 'profits' | 'ref'>>;

export type InvoicePagination = Pick<InvoiceEntity, Pagination>;

export type InvoiceParamsSort = 'issue_date' | 'created_at' | 'updated_at';

export type InvoiceParamsExpand = 'products';

export type InvoiceParamsSelect =
  | 'total_money'
  | 'money_received'
  | 'change_given'
  | 'invoice_status'
  | 'payment_method'
  | 'total_items'
  | 'discounts'
  | 'customer'
  | 'billing_address'
  | 'account_id';
