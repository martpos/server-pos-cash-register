import { PaginateResult } from 'mongoose';

export interface CashRegisterPaginate extends PaginateResult<CashRegisterEntity | null> {}

export interface CashRegisterCU {
  name: string;
  pin: string | null;
  total_products_sold: number;
  money_generated: number;
  inventories: string[];
  created_by: string;
}

export interface CashRegisterUpdate {
  name: string;
  pin: string | null;
  total_products_sold: number;
  money_generated: number;
  inventories: string[];
}

export interface CashRegisterEntity extends CashRegisterCU {
  uuid: string;
  mid: string;
  ref: string;
}
