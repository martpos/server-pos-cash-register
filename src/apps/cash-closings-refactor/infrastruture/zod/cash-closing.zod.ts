import { z } from 'zod';

const EntityCashClosingSchema = z.object({
  initial_cash: z
    .number({
      required_error: 'Initial cash is required and must be a number.',
      invalid_type_error: 'Initial cash has to be a number',
    })
    .positive({ message: 'Initial cash must be a positive number greater than zero.' }),

  final_cash: z
    .number({
      required_error: 'Final cash is required and must be a number.',
      invalid_type_error: 'Final cash has to be a number',
    })
    .positive({ message: 'Final cash must be a positive number greater than zero.' }),

  cash_register_id: z
    .string({
      invalid_type_error: 'Cash register id is required and must be a string.',
      required_error: 'Cash register id is required and cannot be empty.',
    })
    .min(1, { message: 'Cash register id must be a non-empty string.' }),
  branch_id: z.string().nullable().optional(),
  employee_id: z.string().nullable().optional(),
});

const OperationOpenCashSchema = EntityCashClosingSchema.pick({
  initial_cash: true,
  cash_register_id: true,
});

const OperationCloseCashSchema = EntityCashClosingSchema.pick({
  final_cash: true,
});

export { EntityCashClosingSchema, OperationOpenCashSchema, OperationCloseCashSchema };
