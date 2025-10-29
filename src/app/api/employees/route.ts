import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { employees } from '@/lib/schema';
import { ilike, or, asc, desc, count } from 'drizzle-orm';
import { createEmployeeSchema } from '@/lib/validators';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.trim() || '';
    const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 100);
    const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0);
    const sort = searchParams.get('sort') || 'lastName';
    const order = (searchParams.get('order') || 'asc').toLowerCase() === 'desc' ? 'desc' : 'asc';

    let whereClause = undefined;
    if (q) {
      whereClause = or(
        ilike(employees.firstName, `%${q}%`),
        ilike(employees.lastName, `%${q}%`),
        ilike(employees.email, `%${q}%`),
        ilike(employees.department, `%${q}%`),
        ilike(employees.title, `%${q}%`)
      );
    }

    const orderByColumn = 
      sort === 'firstName' ? employees.firstName :
      sort === 'email' ? employees.email :
      sort === 'department' ? employees.department :
      sort === 'title' ? employees.title :
      employees.lastName;

    const orderBy = order === 'asc' ? asc(orderByColumn) : desc(orderByColumn);

    const [rows, [{ value: total }]] = await Promise.all([
      db.select().from(employees)
        .where(whereClause)
        .orderBy(orderBy)
        .limit(limit)
        .offset(offset),
      db.select({ value: count() }).from(employees).where(whereClause)
    ]);

    return NextResponse.json({ data: rows, total });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createEmployeeSchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const [created] = await db
      .insert(employees)
      .values({
        ...parsed.data,
        startDate: parsed.data.startDate ? (parsed.data.startDate as any) : null,
        phone: parsed.data.phone || null,
        location: parsed.data.location || null,
        bio: parsed.data.bio || null,
        photoUrl: parsed.data.photoUrl || null,
      })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Error creating employee:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
