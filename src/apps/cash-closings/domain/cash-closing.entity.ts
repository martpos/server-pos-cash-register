//Definitios
export interface EntityCashClosing {
  mmid: string;
  closure_status: boolean;
  initial_cash: number;
  final_cash: number;
  cash_register_id: string;
  account_id: string;
  branch_id: string | null;
  employee_id: string | null;
  opened_at: Date;
  closed_at: Date | null;
}

//Operations
type PropertiesOpen =
  | 'initial_cash'
  | 'cash_register_id'
  | 'branch_id'
  | 'employee_id'
  | 'account_id';
export type OperationOpenCash = Pick<EntityCashClosing, PropertiesOpen>;

//Responses
export type ResponseDocumentCashClosing = Omit<EntityCashClosing, 'account_id'>;

type PropertiesDocument = PropertiesOpen;
export type ResponsePaginateDocumentCashClosing = Omit<EntityCashClosing, PropertiesDocument>;
