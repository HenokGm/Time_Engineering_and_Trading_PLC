import { NextResponse } from 'next/server';
import { getProducts, saveProduct } from '@/lib/db';
import { Product } from '@/lib/types';
import { slugify } from '@/lib/utils';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get('categoryId') || undefined;
  const search = searchParams.get('search') || undefined;
  const brand = searchParams.get('brand') || undefined;
  const tag = searchParams.get('tag') || undefined;
  const status = searchParams.get('status') || undefined;
  const sortBy = searchParams.get('sortBy') as any || undefined;
  const featured = searchParams.has('featured') ? searchParams.get('featured') === 'true' : undefined;

  const products = getProducts({
    categoryId,
    search,
    brand,
    tag,
    status,
    sortBy,
    featured,
  });

  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = body.id || `prod-${Date.now()}`;
    const slug = body.slug || slugify(body.name);
    
    const newProduct: Product = {
      ...body,
      id,
      slug,
      status: body.status || 'published',
      tags: Array.isArray(body.tags) ? body.tags : (body.tags ? body.tags.split(',').map((t: string) => t.trim()) : []),
      images: Array.isArray(body.images) && body.images.length ? body.images : ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'],
      attributes: body.attributes || {},
      variants: body.variants || [],
      pricing: body.pricing || { basePrice: 0, pricePerUnit: 'per unit', tierPricing: [], moq: 1 },
      relatedProductIds: body.relatedProductIds || [],
      documents: body.documents || [],
      seo: body.seo || { metaTitle: body.name, metaDescription: body.shortDescription || '' },
      showPrice: body.showPrice !== false,
    };

    const saved = saveProduct(newProduct, "Admin User");
    return NextResponse.json(saved, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create product' }, { status: 400 });
  }
}

