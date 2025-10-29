import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import EmployeeCard from '@/components/employee-card';
import SearchBar from '@/components/search-bar';
import { Plus, Users } from 'lucide-react';
import type { Employee } from '@/lib/schema';

async function getEmployees(query: string): Promise<{ data: Employee[]; total: number }> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const url = new URL('/api/employees', baseUrl);
  if (query) url.searchParams.set('q', query);
  
  const res = await fetch(url.toString(), {
    cache: 'no-store',
  });
  
  if (!res.ok) {
    console.error('Failed to fetch employees');
    return { data: [], total: 0 };
  }
  
  return res.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || '';
  const { data: employees = [], total = 0 } = await getEmployees(query);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              Employee Directory
            </h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{total} {total === 1 ? 'employee' : 'employees'}</span>
            </p>
          </div>
          <Link href="/employees/new">
            <Button className="gap-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <Plus className="h-4 w-4" />
              Add Employee
            </Button>
          </Link>
        </div>
        <Separator />
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <Suspense fallback={<div className="h-10 bg-muted animate-pulse rounded-md" />}>
          <SearchBar />
        </Suspense>
      </div>

      {/* Employee Grid */}
      {employees.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {employees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
          <div className="rounded-full bg-muted p-6 mb-4">
            <Users className="h-12 w-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No employees found</h3>
          <p className="text-muted-foreground mb-6 max-w-sm">
            {query
              ? "Try adjusting your search terms or clear the search to see all employees."
              : "Get started by adding your first employee to the directory."}
          </p>
          {!query && (
            <Link href="/employees/new">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Employee
              </Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
