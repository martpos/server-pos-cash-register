import cors from 'cors';
import express, { json } from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import '../types';
import {
  cashClosingRoute,
  cashRegistersRoute,
  invoiceRoute,
  routeCashRegisters,
} from './apps';
import { corsConfig } from './config';
import { defaultOptionsSchemaPlugin } from './libs';
import { translations, VerifyJwtToken } from './middleware';
import mongoosePaginate from 'mongoose-paginate-v2';

const app = express();

mongoose.plugin(defaultOptionsSchemaPlugin);
mongoose.plugin(mongoosePaginate);

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(translations);

app.use('/beta/api/v1/cash-registers', VerifyJwtToken, routeCashRegisters);
app.use('/api/v1/cash-registers', VerifyJwtToken, cashRegistersRoute);
app.use('/api/v1/cash-closings', VerifyJwtToken, cashClosingRoute);
app.use('/api/v1/invoices', VerifyJwtToken, invoiceRoute);

export { app };
