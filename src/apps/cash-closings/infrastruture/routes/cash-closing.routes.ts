import { Router } from 'express';
import { CashClosingMongo as Repository } from '../repository';
import { CashClosingController as Controller } from '../controllers';
import { CashClosingUseCases as UseCases } from '../../app';

export const cashClosingRoute = Router();
const CashClosingRepo = new Repository();
const CashClosingUseCases = new UseCases(CashClosingRepo);
const { getAccountCashClosings, getCashClosingsByRegister, getCashClosingById, openCashRegister, closeCashClosing } =
  new Controller(CashClosingUseCases);

const route = cashClosingRoute;

route.get('/byAccount', getAccountCashClosings);
route.get('/byRegister/:cash_register_m_id', getCashClosingsByRegister);
route.get('/byId/:cash_closing_m_id', getCashClosingById);
route.post('/open', openCashRegister);
route.put('/close/:cash_register_m_id', closeCashClosing);
