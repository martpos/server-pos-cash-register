import mongoosePaginate from 'mongoose-paginate-v2';
import { PaginateModel, Schema, model } from 'mongoose';
import { CashClosingEntity } from '../../domain';

interface document extends Document, CashClosingEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret.id;
  return ret;
};

const schema = new Schema<document>(
  {
    cash_register_m_id: { type: String, required: true },
    created_by: { type: String, required: true },
    m_id: { type: String, unique: true },
    uuid: { type: String, unique: true },
    ref: { type: String, unique: true },
    is_open: { type: Boolean },
    opened_at: { type: Date },
    closed_at: { type: Date, default: undefined },
    total_products_sold: { type: Number },
    money_generated: { type: Number },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
  },
);

schema.plugin(mongoosePaginate);

const cashClosingModel = model<document, PaginateModel<CashClosingEntity>>('CashClosing', schema);
export { cashClosingModel };
