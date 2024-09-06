import { z } from 'zod';

const PaymentMethodEnum = z.enum(['cash', 'credit card', 'debit card', 'bank transfer'], {
  errorMap: () => ({ message: 'Invalid payment method.' }),
});

const InvoiceStatusEnum = z.enum(['paid', 'unpaid', 'pending', 'canceled'], {
  errorMap: () => ({ message: 'Invalid invoice status.' }),
});

const SaleTypeEnum = z.enum(['basic', 'box/unit', 'bulk'], {
  errorMap: () => ({ message: 'Invalid Sale Type' }),
});

const ProductSoldSchema = z.object({
  mmid: z.string().min(1, { message: 'Product MMID is required and cannot be empty.' }),
  product_name: z.string().min(1, { message: 'Product name is required and cannot be empty.' }),
  barcode: z.string().min(1, { message: 'Product barcode is required and cannot be empty.' }),
  sale_type: SaleTypeEnum,
  quantity: z.number().min(1, { message: 'Quantity must be at least 1.' }),
  price_initial: z.number().nonnegative({ message: 'Initial price must be a non-negative number.' }),
  price_final: z.number().nonnegative({ message: 'Final price must be a non-negative number.' }),
});

const DiscountSchema = z.object({
  discount_code: z.string().optional(),
  discount_amount: z.number().nonnegative({ message: 'Discount amount must be a non-negative number.' }),
});

const AddressSchema = z.object({
  street: z.string().optional(),
  city: z.string().min(1, { message: 'City is required and cannot be empty.' }),
  country: z.string().min(1, { message: 'Country is required and cannot be empty.' }),
});

const CustomerSchema = z.object({
  customer_id: z.string().min(1, { message: 'Customer ID is required and cannot be empty.' }),
  name: z.string().min(1, { message: 'Customer name is required and cannot be empty.' }),
  identification_number: z.string().optional(),
  email: z.string().email({ message: 'Invalid email address format.' }).optional(),
  phone: z.string().optional(),
});

const InvoiceCreateSchema = z.object({
  money_received: z.number().min(0, { message: 'Money received must be a non-negative number.' }),
  invoice_status: InvoiceStatusEnum,
  payment_method: PaymentMethodEnum,
  cash_register_id: z.string().min(1, { message: 'Cash register ID is required and cannot be empty.' }),
  discounts: DiscountSchema.optional(),
  customer: CustomerSchema.optional(),
  billing_address: AddressSchema.optional(),
  account_id: z.string().min(1, { message: 'Account ID is required and cannot be empty.' }).optional(),
  employee_id: z.string().optional(),
  branch_id: z.string().optional(),
  business_id: z.string().optional(),
  products: z.array(ProductSoldSchema).min(1, { message: 'At least one product must be provided.' }),
});

const InvoiceUpdateSchema = z.object({
  invoice_status: z.enum(['unpaid', 'canceled'], {
    errorMap: () => ({ message: 'Invalid invoice status.' }),
  }),
});

export { InvoiceCreateSchema, InvoiceUpdateSchema };
