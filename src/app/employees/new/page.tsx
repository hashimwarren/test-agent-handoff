import EmployeeForm from '@/components/employee-form';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewEmployeePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8 space-y-4">
        <Link href="/">
          <Button variant="ghost" className="gap-2 -ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to directory
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Employee</h1>
          <p className="text-muted-foreground mt-2">
            Fill in the employee information below. Fields marked with * are required.
          </p>
        </div>
        <Separator />
      </div>

      {/* Form */}
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <EmployeeForm />
      </div>
    </div>
  );
}
