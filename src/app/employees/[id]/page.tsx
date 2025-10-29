import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { employees } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Calendar, ArrowLeft, Edit } from 'lucide-react';
import Link from 'next/link';

async function getEmployee(id: number) {
  const [employee] = await db.select().from(employees).where(eq(employees.id, id));
  return employee;
}

export default async function EmployeeDetailPage({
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

  const initials = `${employee.firstName[0]}${employee.lastName[0]}`.toUpperCase();
  const startDateFormatted = employee.startDate
    ? new Date(employee.startDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8 space-y-4">
        <Link href="/">
          <Button variant="ghost" className="gap-2 -ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to directory
          </Button>
        </Link>
      </div>

      {/* Employee Profile Card */}
      <Card className="overflow-hidden shadow-md">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 pb-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            {/* Large Photo for Visual Recognition */}
            <div className="flex-shrink-0">
              <Avatar className="h-32 w-32 ring-2 ring-background shadow-lg">
                <AvatarImage 
                  src={employee.photoUrl || undefined} 
                  alt={`${employee.firstName} ${employee.lastName}`} 
                  className="object-cover"
                />
                <AvatarFallback className="bg-gradient-to-br from-primary/30 to-primary/20 text-4xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
            
            {/* Employee Info */}
            <div className="flex-1">
              <CardTitle className="text-3xl mb-2">
                {employee.firstName} {employee.lastName}
              </CardTitle>
              <p className="text-lg text-muted-foreground mb-2">{employee.title}</p>
              <Badge variant="secondary" className="text-sm">
                {employee.department}
              </Badge>
            </div>
            
            {/* Edit Button */}
            <div className="flex-shrink-0">
              <Link href={`/employees/${employee.id}/edit`}>
                <Button className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Contact Information */}
          <div className="space-y-4 mb-6">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="grid gap-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a 
                    href={`mailto:${employee.email}`} 
                    className="text-foreground hover:text-primary transition-colors duration-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    {employee.email}
                  </a>
                </div>
              </div>

              {employee.phone && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <a 
                      href={`tel:${employee.phone}`} 
                      className="text-foreground hover:text-primary transition-colors duration-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                    >
                      {employee.phone}
                    </a>
                  </div>
                </div>
              )}

              {employee.location && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">{employee.location}</p>
                  </div>
                </div>
              )}

              {startDateFormatted && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Start Date</p>
                    <p className="text-foreground font-medium">{startDateFormatted}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          {employee.bio && (
            <>
              <Separator className="my-6" />
              <div>
                <h3 className="text-lg font-semibold mb-3">About</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {employee.bio}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
