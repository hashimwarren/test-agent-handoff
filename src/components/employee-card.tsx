'use client';

import { type Employee } from '@/lib/schema';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Calendar, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type EmployeeCardProps = {
  employee: Employee;
};

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/employees/${employee.id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete');

      toast.success('Employee deleted successfully');
      router.refresh();
    } catch (error) {
      toast.error('Failed to delete employee');
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  const initials = `${employee.firstName[0]}${employee.lastName[0]}`.toUpperCase();
  const startDateFormatted = employee.startDate
    ? new Date(employee.startDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-6">
        {/* Header with Avatar and Quick Actions */}
        <div className="flex items-start justify-between mb-4">
          <Link href={`/employees/${employee.id}`} className="flex items-center gap-4 flex-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Avatar className="h-16 w-16 ring-2 ring-background shadow-sm transition-transform duration-300 group-hover:scale-110">
              <AvatarImage src={employee.photoUrl || undefined} alt={`${employee.firstName} ${employee.lastName}`} />
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-lg font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold truncate transition-colors group-hover:text-primary">
                {employee.firstName} {employee.lastName}
              </h3>
              <p className="text-sm text-muted-foreground truncate">{employee.title}</p>
              <Badge variant="secondary" className="mt-2 text-xs">
                {employee.department}
              </Badge>
            </div>
          </Link>

          {/* Quick Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Link href={`/employees/${employee.id}/edit`}>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Edit className="h-4 w-4" />
                <span className="sr-only">Edit</span>
              </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Delete</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete employee?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {employee.firstName} {employee.lastName}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="bg-destructive hover:bg-destructive/90"
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 flex-shrink-0" />
            <a href={`mailto:${employee.email}`} className="truncate hover:text-primary transition-colors">
              {employee.email}
            </a>
          </div>
          
          {employee.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 flex-shrink-0" />
              <a href={`tel:${employee.phone}`} className="hover:text-primary transition-colors">
                {employee.phone}
              </a>
            </div>
          )}
          
          {employee.location && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{employee.location}</span>
            </div>
          )}
          
          {startDateFormatted && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4 flex-shrink-0" />
              <span>Started {startDateFormatted}</span>
            </div>
          )}
        </div>

        {/* Bio Preview */}
        {employee.bio && (
          <p className="mt-4 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {employee.bio}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
