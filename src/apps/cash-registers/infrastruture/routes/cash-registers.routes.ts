import { Router } from 'express';
import { UseCasesCashRegisters as UseCases } from '../../app';
import { ControllerCashRegisters as Controllers } from '../controllers';
import { MongoCashRegisters as Repository } from '../repository';
import { createCashRegistersZod, updateCashRegistersZod } from '../zod';
import { schemaValidatorZod } from '../../../../middleware';

const repository = new Repository();
const useCases = new UseCases(repository);
const {
  getCashRegisters,
  getACashRegister,
  assingInventoryCashRegister,
  removeAssingInventoryCashRegister,
  removeAssingInventoryFromAllCashRegisters,
  createCashRegisters,
  updateCashRegisters,
  deleteCashRegisters,
} = new Controllers(useCases);

const route = Router();

route.get('/', getCashRegisters);
route.get('/:cash_register_id', getACashRegister);
route.post('/', schemaValidatorZod(createCashRegistersZod), createCashRegisters);
route.put('/assign-inventory/:cash_register_id', assingInventoryCashRegister);
route.put('/remove-assign-inventory/:cash_register_id', removeAssingInventoryCashRegister);
route.put('/remove-assign-inventory-from-all', removeAssingInventoryFromAllCashRegisters);
route.put(
  '/:cash_register_id',
  schemaValidatorZod(updateCashRegistersZod),
  updateCashRegisters,
);
route.delete('/:cash_register_id', deleteCashRegisters);

export { route as routeCashRegisters };
