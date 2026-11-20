import { NextResponse } from 'next/server';
import { getCategoryById, saveCategory, deleteCategory } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const cat = getCategoryById(params.id);
  if (!cat) {
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
  }
  return NextResponse.json(cat);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const existing = getCategoryById(params.id);
    if (!existing) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
    const updated = saveCategory({ ...existing, ...body, id: params.id }, "Admin User");
    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update category' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const success = deleteCategory(params.id, "Admin User");
  if (!success) {
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

