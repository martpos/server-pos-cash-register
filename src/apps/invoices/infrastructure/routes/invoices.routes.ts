import { Router } from 'express';
import { InvoiceMongo as Repository } from '../repository';
import { InvoiceControllers as Controller } from '../controllers';
import { InvoiceUseCases as UseCases } from '../../app';
import { InvoiceCreateSchema, InvoiceUpdateSchema } from '../zod';
import { schemaValidatorZod } from '../../../../middleware';

export const invoiceRoute = Router();
const invoiceRepo = new Repository();
const invoiceUseCases = new UseCases(invoiceRepo);
const {
  createInvoice,
  getInvoiceById,
  getInvoicesByAccount,
  getInvoicesByCashRegister,
  updateStatusInvoice,
} = new Controller(invoiceUseCases);

const route = invoiceRoute;

route.get('/', getInvoicesByAccount);
route.get('/cash-registers/:cash_register_id', getInvoicesByCashRegister);
route.get('/:invoice_id', getInvoiceById);
route.post('/', schemaValidatorZod(InvoiceCreateSchema), createInvoice);
route.put('/status/:invoice_id', schemaValidatorZod(InvoiceUpdateSchema), updateStatusInvoice);
