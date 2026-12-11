import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'PostSprint AI Next.js Engine (Dev Pattern Labs)',
    domain: 'postsprintai.devpatternlabs.com',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
}
