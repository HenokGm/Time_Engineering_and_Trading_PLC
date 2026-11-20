import { NextResponse } from 'next/server';
import { getActivityLogs } from '@/lib/db';

export async function GET() {
  const logs = getActivityLogs(100);
  return NextResponse.json(logs);
}

