import { Schema } from 'mongoose';

const transform = (_doc: any, ret: any) => {
  delete ret._id;
  delete ret.id;
  return ret;
};

export function defaultOptionsSchemaPlugin(schema: Schema) {
  schema.set('timestamps', false);
  schema.set('versionKey', false);
  schema.set('toJSON', { virtuals: true, transform });
  schema.set('toObject', { virtuals: true, transform });
}
