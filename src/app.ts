import cors from 'cors';
import express, { json } from 'express';
import morgan from 'morgan';
import '../types';
import { cashClosingRoute, invoiceRoute, routeCashRegisters, routeCashClosing } from './apps';
import { corsConfig } from './config';
import { translations, VerifyJwtToken } from './middleware';

const app = express();

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(translations);

app.use('/api/v1/cash-registers', VerifyJwtToken, routeCashRegisters);
app.use('/api/v1/cash-closings', VerifyJwtToken, cashClosingRoute);
app.use('/api/v1/cash-closings/refactor', VerifyJwtToken, routeCashClosing);
app.use('/api/v1/invoices', VerifyJwtToken, invoiceRoute);

export { app };
