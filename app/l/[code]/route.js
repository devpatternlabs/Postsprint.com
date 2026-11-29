import { NextResponse } from 'next/server';
const db = require('../../../lib/db');

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const code = params?.code?.trim();
    if (!code) {
      return NextResponse.redirect(new URL('/', request.url), 302);
    }

    const shortlink = await db.getShortlink(code);
    if (!shortlink || !shortlink.original_url) {
      return NextResponse.redirect(new URL('/', request.url), 302);
    }

    // Record click asynchronously
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || '';
    const referer = request.headers.get('referer') || '';

    try {
      await db.recordShortlinkClick(code, { ip, userAgent, referer });
    } catch (err) {
      console.error('[Shortlink Click Log Error]', err.message);
    }

    return NextResponse.redirect(new URL(shortlink.original_url), 302);
  } catch (err) {
    console.error('[Shortlink Handler Error]', err.message);
    return NextResponse.redirect(new URL('/', request.url), 302);
  }
}
