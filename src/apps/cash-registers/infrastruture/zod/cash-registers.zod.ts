import { z } from 'zod';

export const createCashRegistersZod = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(255, 'Name cannot exceed 255 characters'),
});

export const updateCashRegistersZod = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(255, 'Name cannot exceed 255 characters')
    .optional(),
  pin: z.number().nullable().optional(),
});
