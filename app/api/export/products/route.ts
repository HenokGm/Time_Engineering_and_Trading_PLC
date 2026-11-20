import { NextResponse } from 'next/server';
import { exportProductsToCSV } from '@/lib/db';

export async function GET() {
  const csv = exportProductsToCSV();
  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="voltpulse-products-catalog.csv"',
    },
  });
}

