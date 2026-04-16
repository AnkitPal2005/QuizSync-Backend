import { z } from 'zod';
import { USER_ROLES } from '../constants/roles';

export const registerSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  role: z.enum(USER_ROLES).default('STUDENT'),
});

export type RegisterBody = z.infer<typeof registerSchema>;