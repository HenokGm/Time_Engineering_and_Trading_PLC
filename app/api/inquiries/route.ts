import { NextResponse } from 'next/server';
import { getInquiries, createInquiry } from '@/lib/db';

export async function GET() {
  const inquiries = getInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.customerName || !body.email || !body.message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }
    const newInquiry = createInquiry({
      type: body.type || 'rfq',
      customerName: body.customerName,
      email: body.email,
      phone: body.phone || '',
      company: body.company || '',
      message: body.message,
      status: 'new',
      items: body.items || [],
      assignedTo: undefined,
      adminNotes: '',
    });
    return NextResponse.json(newInquiry, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit inquiry' }, { status: 400 });
  }
}

