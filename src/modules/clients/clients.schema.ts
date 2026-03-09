import { z } from 'zod';

export const CreateClientSchema = z.object({
  name: z.string().min(1),
  email: z.string(),
  age: z.number().int().min(0),
  status: z.boolean().optional().default(true),
  familyProfile: z.string().optional().default(""),
});

export const UpdateClientSchema = CreateClientSchema.partial();

export type CreateClientInput = z.infer<typeof CreateClientSchema>;
export type UpdateClientInput = z.infer<typeof UpdateClientSchema>;
