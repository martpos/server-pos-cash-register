import { Router } from 'express';
import { InvoiceMongo as Repository } from '../repository';
import { InvoiceControllers as Controller } from '../controllers';
import { InvoiceUseCases as UseCases } from '../../app';

export const invoiceRoute = Router();
const invoiceRepo = new Repository();
const invoiceUseCases = new UseCases(invoiceRepo);
const { createInvoice, getInvoiceById, getInvoicesByAccount, getInvoicesByCashRegister } = new Controller(
  invoiceUseCases,
);

const route = invoiceRoute;

route.get('/getInvoicesByAccount', getInvoicesByAccount);
route.get('/getInvoicesByCashRegister/:cash_register_id', getInvoicesByCashRegister);
route.get('/getInvoiceById/:invoice_id', getInvoiceById);
route.post('/createInvoice', createInvoice);
