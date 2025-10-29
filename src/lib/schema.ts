import { pgTable, serial, varchar, text, timestamp, date, index } from 'drizzle-orm/pg-core';

export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  firstName: varchar('first_name', { length: 50 }).notNull(),
  lastName: varchar('last_name', { length: 50 }).notNull(),
  title: varchar('title', { length: 100 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 30 }),
  location: varchar('location', { length: 100 }),
  startDate: date('start_date'),
  bio: text('bio'),
  photoUrl: varchar('photo_url', { length: 512 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (t) => ({
  nameIdx: index('employees_name_idx').on(t.lastName, t.firstName),
  deptIdx: index('employees_dept_idx').on(t.department),
  emailIdx: index('employees_email_idx').on(t.email),
}));

export type Employee = typeof employees.$inferSelect;
export type NewEmployee = typeof employees.$inferInsert;
