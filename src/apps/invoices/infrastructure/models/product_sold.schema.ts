import mongoosePaginate from 'mongoose-paginate-v2';
import { PaginateModel, Schema, model, Document } from 'mongoose';
import { ProductSoldEntity, SaleType } from '../../domain';

interface Entity extends Document, ProductSoldEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret.id;
  return ret;
};

const schema = new Schema<Entity>(
  {
    mmid: { type: String, required: true },
    product_name: { type: String, required: true },
    barcode: { type: String, required: true },
    sale_type: {
      type: String,
      enum: Object.values(SaleType),
      required: true,
    },
    quantity: { type: Number, required: true, min: 1 },
    price_initial: { type: Number, required: true, min: 0 },
    price_final: { type: Number, required: true, min: 0 },
    invoice_id: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
    _id: false,
  },
);

schema.plugin(mongoosePaginate);

const productSoldModel = model<Entity, PaginateModel<Entity>>('product_sold', schema);

export { productSoldModel };
