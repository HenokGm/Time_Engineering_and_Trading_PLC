import { NextResponse } from 'next/server';
import { updateInquiryStatus } from '@/lib/db';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const updated = updateInquiryStatus(params.id, body.status, body.adminNotes, body.assignedTo, "Admin User");
    if (!updated) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update inquiry' }, { status: 400 });
  }
}

