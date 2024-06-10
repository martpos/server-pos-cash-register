import { z } from 'zod';

const createCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z
    .number()
    .min(4, 'Choose a longer pin')
    .max(9999, 'The maximum value for pin is 9999')
    .nonnegative('The pin cannot be negative'),
  total_products_sold: z.number().nonnegative('The total products sold cannot be negative'),
  money_generated: z.number().nonnegative('The money generated cannot be negative'),
  inventories: z.string().array().optional(),
  created_by: z.string().min(1, 'Created by is required'),
});

const updateCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z
    .number()
    .min(4, 'Choose a longer pin')
    .max(9999, 'The maximum value for pin is 9999')
    .nonnegative('The pin cannot be negative'),
  total_products_sold: z.number().nonnegative('The total products sold cannot be negative'),
  money_generated: z.number().nonnegative('The money generated cannot be negative'),
  inventories: z.string().array().optional(),
});

export { createCashRegistersZod, updateCashRegistersZod };
