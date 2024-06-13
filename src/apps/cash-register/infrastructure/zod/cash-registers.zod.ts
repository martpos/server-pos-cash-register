import { z } from 'zod';

const createCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z.string().optional().nullable(),
  total_products_sold: z.number().nonnegative('The total products sold cannot be negative'),
  money_generated: z.number().nonnegative('The money generated cannot be negative'),
  inventories: z.string().array().optional(),
});

const updateCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z.string().optional().nullable(),
  total_products_sold: z.number().nonnegative('The total products sold cannot be negative'),
  money_generated: z.number().nonnegative('The money generated cannot be negative'),
  inventories: z.string().array().optional(),
});

export { createCashRegistersZod, updateCashRegistersZod };
