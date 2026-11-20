import { NextResponse } from 'next/server';
import { getHomePageSections, updateHomePageSections, updateSection } from '@/lib/db';

export async function GET() {
  const sections = getHomePageSections();
  return NextResponse.json(sections);
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (Array.isArray(body)) {
      const updated = updateHomePageSections(body, "Admin User");
      return NextResponse.json(updated);
    } else if (body.id) {
      const updated = updateSection(body.id, body, "Admin User");
      return NextResponse.json(updated);
    }
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update sections' }, { status: 400 });
  }
}

