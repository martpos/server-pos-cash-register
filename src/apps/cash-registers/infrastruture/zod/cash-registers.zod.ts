import { z } from 'zod';

export const createCashRegistersZod = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(255, 'Name cannot exceed 255 characters'),
  account_id: z.string().min(1, 'Account ID is required'),
});

export const updateCashRegistersZod = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(255, 'Name cannot exceed 255 characters')
    .optional(),
  pin: z.number().nullable().optional(),
});
