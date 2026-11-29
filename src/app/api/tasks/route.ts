import { NextResponse } from 'next/server';
import { getTasks, completeTask } from '@/lib/storage';

export async function GET() {
  return NextResponse.json(getTasks());
}

export async function POST(request: Request) {
  const { id } = await request.json();
  const success = completeTask(id);
  return NextResponse.json({ success });
}
