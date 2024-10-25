import mongoosePaginate from 'mongoose-paginate-v2';
import { PaginateModel, Schema, model, Document } from 'mongoose';
import { InvoiceEntity, InvoiceStatus, PaymentMethod } from '../../domain';

interface Entity extends Document, InvoiceEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret.id;
  return ret;
};

const invoiceSchema = new Schema<Entity>(
  {
    mmid: { type: String, required: true, unique: true },
    ref: { type: String, required: true, unique: true },
    invoice_number: { type: String, required: true },
    issue_date: { type: Date, required: true },
    total_money: { type: Number, required: true },
    money_received: { type: Number, required: true },
    change_given: { type: Number, required: true },
    payment_method: {
      type: String,
      enum: Object.values(PaymentMethod),
      required: true,
    },
    total_items: { type: Number, required: true },
    invoice_status: {
      type: String,
      enum: Object.values(InvoiceStatus),
      required: true,
    },
    account_id: { type: String, required: true },
    customer: {
      type: {
        customer_id: { type: String, required: true },
        name: { type: String, required: true },
        identification_number: { type: String },
        email: { type: String },
        phone: { type: String },
      },
      default: null,
    },
    billing_address: {
      type: {
        street: { type: String },
        city: { type: String, required: true },
        country: { type: String, required: true },
      },
      default: null,
    },
    discounts: {
      type: {
        discount_code: { type: String },
        discount_amount: { type: Number, required: true },
      },
      default: null,
    },
    branch_id: { type: String, default: null },
    business_id: { type: String, default: null },
    employee_id: { type: String, default: null },
    cash_register_id: { type: String, required: true },
    cash_closing_id: { type: String, required: true },
    profit: { type: Number, required: true },
    profit_plus_taxes: { type: Number, required: true },
    taxes_amount: { type: Number, required: true },
    subtotal: { type: Number, required: true },
    losses: { type: Number, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
  },
);

invoiceSchema.plugin(mongoosePaginate);

const invoiceModel = model<Entity, PaginateModel<Entity>>('Invoice', invoiceSchema);

export { invoiceModel };
