import { NextResponse } from 'next/server';
import { getCategories, saveCategory } from '@/lib/db';
import { Category } from '@/lib/types';
import { slugify } from '@/lib/utils';

export async function GET() {
  const categories = getCategories();
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = body.id || `cat-${Date.now()}`;
    const slug = body.slug || slugify(body.name);

    const newCategory: Category = {
      ...body,
      id,
      slug,
      order: body.order || 99,
      featured: body.featured ?? true,
      displayMode: body.displayMode || 'grid',
      seo: body.seo || { metaTitle: body.name, metaDescription: body.description || '' },
      image: body.image || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    };

    const saved = saveCategory(newCategory, "Admin User");
    return NextResponse.json(saved, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create category' }, { status: 400 });
  }
}

