import { Router } from 'express';
import { CashRegisterMongo as Repository } from '../repository';
import { CashRegisterUseCases as UseCase } from '../../app/';
import { CashRegisterController as Controllers } from '../controllers';
import { schemaValidatorZod } from '../../../../middleware';
import { createCashRegistersZod, updateCashRegistersZod } from '../zod';

const MongoInventoryRepository = new Repository();
const inventoryUseCase = new UseCase(MongoInventoryRepository);
const {
  searchCashRegistersFromAnAccount,
  getCashRegistersFromAnAccount,
  getACashRegisterFromAnAccount,
  createCashRegister,
  updateCashRegister,
  deleteCashRegister,
} = new Controllers(inventoryUseCase);

export const cashRegistersRoute = Router();

const route = cashRegistersRoute;

route.get('/searchCashRegistersFromAnAccount', searchCashRegistersFromAnAccount);
route.get('/cashRegistersFromAnAccount', getCashRegistersFromAnAccount);
route.get('/aCashRegisterFromAnAccount/:cash_register_id', getACashRegisterFromAnAccount);
route.post('/', schemaValidatorZod(createCashRegistersZod), createCashRegister);
route.put('/:cash_register_id', schemaValidatorZod(updateCashRegistersZod), updateCashRegister);
route.delete('/:cash_register_id', deleteCashRegister);
