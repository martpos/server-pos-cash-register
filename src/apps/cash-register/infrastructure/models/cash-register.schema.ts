import mongoosePaginate from 'mongoose-paginate-v2';
import { PaginateModel, Schema, model } from 'mongoose';
import { CashRegisterEntity } from '../../domain';

interface document extends Document, CashRegisterEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret.id;
  return ret;
};

const schema = new Schema<document>(
  {
    uuid: { type: String, required: true, unique: true },
    mid: { type: String, required: true, unique: true },
    ref: { type: String, required: true, unique: true },
    pin: { type: Number, required: true },
    name: { type: String, required: true },
    created_by: { type: String, required: true },
    total_products_sold: { type: Number, default: 0 },
    money_generated: { type: Number, default: 0 },
    inventories: { type: [String], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
  },
);

schema.plugin(mongoosePaginate);

const cashRegisterModel = model<document, PaginateModel<CashRegisterEntity>>('CashRegister', schema);
export { cashRegisterModel };
