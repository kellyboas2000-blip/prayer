import { NextResponse } from 'next/server';

// Mock database
let prayers = [
  { id: 1, name: 'Sarah J.', request: 'Please pray for my mother who is undergoing surgery tomorrow.', date: '2024-05-18', amens: 12 },
  { id: 2, name: 'Anonymous', request: 'I am struggling with my mental health and finding it hard to see hope.', date: '2024-05-17', amens: 25 },
  { id: 3, name: 'Michael T.', request: 'Giving thanks for a new job opportunity!', date: '2024-05-16', amens: 8 },
];

export async function GET() {
  return NextResponse.json(prayers);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newPrayer = {
    id: prayers.length + 1,
    name: body.name || 'Anonymous',
    request: body.request,
    date: new Date().toISOString().split('T')[0],
    amens: 0,
  };
  prayers = [newPrayer, ...prayers];
  return NextResponse.json(newPrayer);
}

export async function PATCH(request: Request) {
  const { id } = await request.json();
  prayers = prayers.map(p => p.id === id ? { ...p, amens: p.amens + 1 } : p);
  return NextResponse.json({ success: true });
}
