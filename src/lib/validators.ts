import { z } from 'zod';

export const employeeBaseSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  title: z.string().min(1, 'Title is required').max(100),
  department: z.string().min(1, 'Department is required').max(100),
  email: z.string().email('Invalid email address').max(255),
  phone: z.string().max(30).optional().or(z.literal('')),
  location: z.string().max(100).optional().or(z.literal('')),
  startDate: z.string().optional().or(z.literal('')),
  bio: z.string().optional().or(z.literal('')),
  photoUrl: z.string().url('Must be a valid URL').max(512).optional().or(z.literal('')),
});

export const createEmployeeSchema = employeeBaseSchema;
export const updateEmployeeSchema = employeeBaseSchema.partial();

export type EmployeeCreateInput = z.infer<typeof createEmployeeSchema>;
export type EmployeeUpdateInput = z.infer<typeof updateEmployeeSchema>;
