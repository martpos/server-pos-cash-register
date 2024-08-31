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
    uuid: { type: String, required: true, unique: true },
    m_id: { type: String, required: true, unique: true },
    ref: { type: String, required: true, unique: true },
    cash_register_m_id: { type: String, required: true },
    is_open: { type: Boolean, required: true },
    opened_at: { type: Date, required: true },
    closed_at: { type: Date, default: undefined },
    total_products_sold: { type: Number, required: true },
    money_generated: { type: Number, required: true },
    created_by: { type: String, required: true },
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
