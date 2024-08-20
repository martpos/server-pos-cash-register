import { z } from 'zod';

const createCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z.string().optional().nullable(),
});

const updateCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
});

const assignedInventoryZod = z.object({
  inventory_id: z.string(),
});

export { createCashRegistersZod, updateCashRegistersZod, assignedInventoryZod };
