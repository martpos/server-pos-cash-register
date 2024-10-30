import { Router } from 'express';
import { UseCasesCashClosing as UseCases } from '../../app';
import { ControllersCashClosing as Controllers } from '../controllers';
import { MongoCashClosings as Repository } from '../repository';
import { schemaValidatorZod } from '../../../../middleware';
import { OperationCloseCashSchema, OperationOpenCashSchema } from '../zod';

const repository = new Repository();
const useCases = new UseCases(repository);
const {
  closeCashRegister,
  getCashClosingByID,
  getCashClosingsByCashRegisterID,
  getCurrentCashClosingByCashRegisterID,
  openCashRegister,
} = new Controllers(useCases);

const route = Router();

route.post('/open', schemaValidatorZod(OperationOpenCashSchema), openCashRegister);
route.post(
  '/close/:cash_register_id',
  schemaValidatorZod(OperationCloseCashSchema),
  closeCashRegister,
);
route.get('/current/:cash_register_id', getCurrentCashClosingByCashRegisterID);
route.get('/all/:cash_register_id', getCashClosingsByCashRegisterID);
route.get('/:cash_closing_id', getCashClosingByID);

export { route as routeCashClosing };
