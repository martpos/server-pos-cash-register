import { Document, PaginateModel, Schema, model } from 'mongoose';
import { EntityCashClosing } from '../../domain';
import { defaultOptionsSchemaPlugin } from '../../../../libs';
import mongoosePaginate from 'mongoose-paginate-v2';

interface Entity extends Document, EntityCashClosing {}

const schema = new Schema<Entity>({
  mmid: { type: String, required: true, unique: true },
  closure_status: { type: Boolean, default: true },
  initial_cash: { type: Number, required: true },
  final_cash: { type: Number, default: 0 },
  cash_register_id: { type: String, required: true },
  account_id: { type: String, required: true },
  branch_id: { type: String, default: null },
  employee_id: { type: String, default: null },
  opened_at: { type: Date, default: Date.now },
  closed_at: { type: Date, default: null },
});

schema.plugin(defaultOptionsSchemaPlugin);
schema.plugin(mongoosePaginate);

const cashClosingModel = model<Entity, PaginateModel<EntityCashClosing>>('cash_closing', schema);

export { cashClosingModel };
