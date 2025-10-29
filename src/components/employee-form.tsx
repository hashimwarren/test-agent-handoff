'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createEmployeeSchema, type EmployeeCreateInput } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type EmployeeFormProps = {
  defaultValues?: Partial<EmployeeCreateInput>;
  employeeId?: number;
  onSuccess?: () => void;
};

export default function EmployeeForm({ defaultValues, employeeId, onSuccess }: EmployeeFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeCreateInput>({
    resolver: zodResolver(createEmployeeSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      title: '',
      department: '',
      email: '',
      phone: '',
      location: '',
      startDate: '',
      bio: '',
      photoUrl: '',
      ...defaultValues,
    },
  });

  const onSubmit = async (values: EmployeeCreateInput) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(
        employeeId ? `/api/employees/${employeeId}` : '/api/employees',
        {
          method: employeeId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        }
      );

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Request failed');
      }

      toast.success(employeeId ? 'Employee updated successfully' : 'Employee created successfully');
      
      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name fields */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-sm font-medium">
            First name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="firstName"
            {...register('firstName')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            aria-invalid={errors.firstName ? 'true' : 'false'}
          />
          {errors.firstName && (
            <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-sm font-medium">
            Last name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lastName"
            {...register('lastName')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            aria-invalid={errors.lastName ? 'true' : 'false'}
          />
          {errors.lastName && (
            <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      {/* Title and Department */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-sm font-medium">
            Title <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            {...register('title')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            aria-invalid={errors.title ? 'true' : 'false'}
          />
          {errors.title && (
            <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="department" className="text-sm font-medium">
            Department <span className="text-destructive">*</span>
          </Label>
          <Input
            id="department"
            {...register('department')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            aria-invalid={errors.department ? 'true' : 'false'}
          />
          {errors.department && (
            <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.department.message}
            </p>
          )}
        </div>
      </div>

      {/* Email and Phone */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            aria-invalid={errors.email ? 'true' : 'false'}
          />
          {errors.email && (
            <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            {...register('phone')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Location and Start Date */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-medium">
            Location
          </Label>
          <Input
            id="location"
            {...register('location')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="startDate" className="text-sm font-medium">
            Start date
          </Label>
          <Input
            id="startDate"
            type="date"
            {...register('startDate')}
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Photo URL */}
      <div className="space-y-2">
        <Label htmlFor="photoUrl" className="text-sm font-medium">
          Photo URL
        </Label>
        <Input
          id="photoUrl"
          type="url"
          placeholder="https://example.com/photo.jpg"
          {...register('photoUrl')}
          className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
        />
        {errors.photoUrl && (
          <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-200">
            {errors.photoUrl.message}
          </p>
        )}
      </div>

      {/* Bio */}
      <div className="space-y-2">
        <Label htmlFor="bio" className="text-sm font-medium">
          Bio
        </Label>
        <Textarea
          id="bio"
          rows={4}
          placeholder="Tell us about this employee..."
          {...register('bio')}
          className="resize-none transition-all duration-200 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Submit Button */}
      <div className="flex items-center gap-3 pt-4 border-t">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-w-[120px] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          {isSubmitting ? 'Saving...' : employeeId ? 'Save changes' : 'Create employee'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="transition-all duration-200 hover:bg-accent"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
