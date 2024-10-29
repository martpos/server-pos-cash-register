import { Document, PaginateModel, Schema, model } from 'mongoose';
import { EntityCashRegisters } from '../../domain';
import { defaultOptionsSchemaPlugin } from '../../../../libs';
import mongoosePaginate from 'mongoose-paginate-v2';

interface Entity extends Document, EntityCashRegisters {}

const schema = new Schema<Entity>({
  name: { type: String, required: true },
  mmid: { type: String, required: true },
  pin: { type: String, default: null },
  inventories: { type: [String], default: [] },
  account_id: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

schema.plugin(defaultOptionsSchemaPlugin);
schema.plugin(mongoosePaginate);

const cashRegisterModel = model<Entity, PaginateModel<EntityCashRegisters>>(
  'cash_register',
  schema,
);

export { cashRegisterModel };
