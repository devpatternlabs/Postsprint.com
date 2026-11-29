import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'PostSprint Next.js Engine',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
}
