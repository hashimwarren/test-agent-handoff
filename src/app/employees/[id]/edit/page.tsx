import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { employees } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import EmployeeForm from '@/components/employee-form';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

async function getEmployee(id: number) {
  const [employee] = await db.select().from(employees).where(eq(employees.id, id));
  return employee;
}

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employeeId = Number(id);

  if (Number.isNaN(employeeId)) {
    notFound();
  }

  const employee = await getEmployee(employeeId);

  if (!employee) {
    notFound();
  }

  const defaultValues = {
    firstName: employee.firstName,
    lastName: employee.lastName,
    title: employee.title,
    department: employee.department,
    email: employee.email,
    phone: employee.phone || '',
    location: employee.location || '',
    startDate: employee.startDate || '',
    bio: employee.bio || '',
    photoUrl: employee.photoUrl || '',
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8 space-y-4">
        <Link href={`/employees/${employee.id}`}>
          <Button variant="ghost" className="gap-2 -ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to profile
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Edit Employee
          </h1>
          <p className="text-muted-foreground mt-2">
            Update information for {employee.firstName} {employee.lastName}
          </p>
        </div>
        <Separator />
      </div>

      {/* Form */}
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <EmployeeForm employeeId={employee.id} defaultValues={defaultValues} />
      </div>
    </div>
  );
}
