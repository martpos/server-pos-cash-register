import { CashRegisterEntity, CashRegisterCU } from './cash-register.entity';
import { v4 as uuid } from 'uuid';
import { mid } from '@mart-dev/id';

export class CashRegisterValue implements CashRegisterEntity {
  uuid: string;
  mid: string;
  ref: string;
  name: string;
  pin: string | null;
  total_products_sold: number;
  money_generated: number;
  inventories: string[];
  created_by: string;

  constructor(cr: CashRegisterCU) {
    this.uuid = uuid();
    this.mid = mid({ prefix: 'cr', length: 32, charactersSet: 'numbers' });
    this.ref = mid({ prefix: 'ref', length: 32, charactersSet: 'numbers' });
    this.name = cr.name;
    this.pin = cr.pin;
    this.total_products_sold = cr.total_products_sold;
    this.money_generated = cr.money_generated;
    this.inventories = cr.inventories;
    this.created_by = cr.created_by;
  }
}
