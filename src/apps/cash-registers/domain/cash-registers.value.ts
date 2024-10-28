import { mid } from '@mart-dev/id';
import { EntityCashRegisters, OperationCreateCashRegisters } from './cash-registers.entity';

export class ValueCashRegisters implements EntityCashRegisters {
  mmid: string;
  name: string;
  pin: number | null;
  inventories: string[];
  account_id: string;
  created_at: Date;
  updated_at: Date;

  constructor({ account_id, name }: OperationCreateCashRegisters) {
    this.account_id = account_id;
    this.name = name;
    this.mmid = mid({ prefix: 'cr-', length: 32, charactersSet: 'all' });
    this.pin = null;
    this.inventories = [];
    this.created_at = new Date();
    this.updated_at = new Date();
  }
}
