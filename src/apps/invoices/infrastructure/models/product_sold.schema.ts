import mongoosePaginate from 'mongoose-paginate-v2';
import { PaginateModel, Schema, model, Document } from 'mongoose';
import { ProductSoldEntity, SaleType } from '../../domain';

interface Entity extends Document, ProductSoldEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret._id;
  delete ret.id;
  return ret;
};

const schema = new Schema<Entity>(
  {
    name: { type: String, required: true },
    price_final: { type: Number, required: true, min: 0 },
    barcode: { type: String, required: true },
    initial_price: { type: Number, required: true, min: 0 },
    price_final_plus_iva: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    iva: { type: Number, required: true },
    mmid: { type: String, required: true },
    invoice_id: { type: String, required: true },
    sale_type: {
      type: String,
      enum: Object.values(SaleType),
      required: true,
    },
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

schema.plugin(mongoosePaginate);

const productSoldModel = model<Entity, PaginateModel<Entity>>('product_sold', schema);

export { productSoldModel };
