import { Router } from 'express';
import { CashRegisterMongo as Repository } from '../repository';
import { CashRegisterUseCases as UseCase } from '../../app/';
import { CashRegisterController as Controllers } from '../controllers';
import { schemaValidatorZod } from '../../../../middleware';
import { assignedInventoryZod, createCashRegistersZod, updateCashRegistersZod } from '../zod';

const MongoInventoryRepository = new Repository();
const inventoryUseCase = new UseCase(MongoInventoryRepository);
const {
  searchCashRegistersFromAnAccount,
  getCashRegistersFromAnAccount,
  getACashRegisterFromAnAccount,
  createCashRegister,
  updateCashRegister,
  deleteCashRegister,
  assignedInventory,
  deleteAssignedInventory,
  removeAssingInventoryFromAllCashRegister,
} = new Controllers(inventoryUseCase);

export const cashRegistersRoute = Router();

const route = cashRegistersRoute;

route.get('/search', searchCashRegistersFromAnAccount);
route.get('/', getCashRegistersFromAnAccount);
route.get('/:cash_register_id', getACashRegisterFromAnAccount);
route.post('/', schemaValidatorZod(createCashRegistersZod), createCashRegister);
route.put('/edit/:cash_register_id', schemaValidatorZod(updateCashRegistersZod), updateCashRegister);
route.put('/assignedInventory/:cash_register_id', schemaValidatorZod(assignedInventoryZod), assignedInventory);
route.delete('/:cash_register_id', deleteCashRegister);
route.put(
  '/deleteAssignedInventory/:cash_register_id',
  schemaValidatorZod(assignedInventoryZod),
  deleteAssignedInventory,
);
route.put(
  '/removeAssingInventoryFromAllCashRegister',
  schemaValidatorZod(assignedInventoryZod),
  removeAssingInventoryFromAllCashRegister,
);
