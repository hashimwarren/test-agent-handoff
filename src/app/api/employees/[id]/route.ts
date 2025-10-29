import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { employees } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { updateEmployeeSchema } from '@/lib/validators';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);
    
    if (Number.isNaN(employeeId)) {
      return NextResponse.json({ error: 'Invalid employee ID' }, { status: 400 });
    }

    const [employee] = await db.select().from(employees).where(eq(employees.id, employeeId));
    
    if (!employee) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json(employee);
  } catch (error) {
    console.error('Error fetching employee:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);
    
    if (Number.isNaN(employeeId)) {
      return NextResponse.json({ error: 'Invalid employee ID' }, { status: 400 });
    }

    const body = await req.json();
    const parsed = updateEmployeeSchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const updateData: any = {
      ...parsed.data,
      updatedAt: new Date(),
    };

    if (parsed.data.startDate !== undefined) {
      updateData.startDate = parsed.data.startDate ? (parsed.data.startDate as any) : null;
    }
    if (parsed.data.phone !== undefined) {
      updateData.phone = parsed.data.phone || null;
    }
    if (parsed.data.location !== undefined) {
      updateData.location = parsed.data.location || null;
    }
    if (parsed.data.bio !== undefined) {
      updateData.bio = parsed.data.bio || null;
    }
    if (parsed.data.photoUrl !== undefined) {
      updateData.photoUrl = parsed.data.photoUrl || null;
    }

    const [updated] = await db
      .update(employees)
      .set(updateData)
      .where(eq(employees.id, employeeId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating employee:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);
    
    if (Number.isNaN(employeeId)) {
      return NextResponse.json({ error: 'Invalid employee ID' }, { status: 400 });
    }

    const [deleted] = await db
      .delete(employees)
      .where(eq(employees.id, employeeId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting employee:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
