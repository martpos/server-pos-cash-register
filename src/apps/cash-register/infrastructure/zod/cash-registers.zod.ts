import { z } from 'zod';

const createCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
  pin: z.string().optional().nullable(),
});

const updateCashRegistersZod = z.object({
  name: z.string().min(1, 'Name is required').max(25, 'The maximum characters is 25 letters'),
});

export { createCashRegistersZod, updateCashRegistersZod };
