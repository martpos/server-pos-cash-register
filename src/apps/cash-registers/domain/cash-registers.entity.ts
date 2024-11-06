// Definitions
export interface EntityCashRegisters {
  mmid: string;
  name: string;
  pin: number | null;
  inventories: string[];
  account_id: string;
  created_at: Date;
  updated_at: Date;
}

//Operations
export type OperationCreateCashRegisters = Pick<EntityCashRegisters, 'name' | 'account_id'>;
export type OperationUpdateCashRegisters = Pick<EntityCashRegisters, 'name' | 'pin'>;

//Responses
export type ResponsePaginateDocumentCashRegisters = Omit<EntityCashRegisters, 'pin' | 'account_id'>;
export type ResponseDocumentCashRegisters = Omit<EntityCashRegisters, 'account_id'>;
export type ResponseDocumentUpdatedManyCashRegisters = {
  acknowledged: boolean;
  matched_count: number;
  modified_count: number;
  upserted_count: number;
};
