import { z } from 'zod';

const PaymentMethodEnum = z.enum(['cash', 'credit card', 'debit card', 'bank transfer']);
const InvoiceStatusEnum = z.enum(['paid', 'unpaid', 'pending', 'canceled']);

const DiscountSchema = z
  .object({
    discount_code: z.string().optional(),
    discount_amount: z.number().min(0),
  })
  .nullable();

const AddressSchema = z
  .object({
    street: z.string().optional(),
    city: z.string(),
    country: z.string(),
  })
  .nullable();

const CustomerSchema = z
  .object({
    customer_id: z.string(),
    name: z.string(),
    identification_number: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
  })
  .nullable();

const InvoiceCreateSchema = z.object({
  total_money: z.number().min(0),
  money_received: z.number().min(0),
  change_given: z.number().min(0),
  payment_method: PaymentMethodEnum,
  total_items: z.number().min(0),
  invoice_status: InvoiceStatusEnum,
  created_by: z.string().min(1),
  customer: CustomerSchema,
  billing_address: AddressSchema,
  discounts: DiscountSchema,
});

export { InvoiceCreateSchema };
