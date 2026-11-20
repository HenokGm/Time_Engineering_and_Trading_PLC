import { NextResponse } from 'next/server';
import { getCMSPages, saveCMSPage } from '@/lib/db';
import { slugify } from '@/lib/utils';

export async function GET() {
  const pages = getCMSPages();
  return NextResponse.json(pages);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = body.id || `page-${Date.now()}`;
    const slug = body.slug || slugify(body.title);
    const newPage = {
      ...body,
      id,
      slug,
      status: body.status || 'published',
      publishedAt: body.publishedAt || new Date().toISOString(),
    };
    const saved = saveCMSPage(newPage, "Admin User");
    return NextResponse.json(saved, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

