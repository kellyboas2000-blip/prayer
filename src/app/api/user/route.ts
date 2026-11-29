import { NextResponse } from 'next/server';
import { getProgress } from '@/lib/storage';

export async function GET() {
  return NextResponse.json(getProgress());
}
