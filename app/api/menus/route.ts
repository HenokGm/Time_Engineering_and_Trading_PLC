import { NextResponse } from 'next/server';
import { getMenuItems, saveMenuItems } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location') as 'header' | 'footer' | 'mobile' | undefined;
  const items = getMenuItems(location || undefined);
  return NextResponse.json(items);
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { location, items } = body;
    if (!location || !Array.isArray(items)) {
      return NextResponse.json({ error: 'location and items array are required.' }, { status: 400 });
    }
    const saved = saveMenuItems(items, location, "Admin User");
    return NextResponse.json(saved);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

