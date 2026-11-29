import { NextResponse } from 'next/server';
const db = require('../../../lib/db');

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const subpath = (searchParams.get('subpath') || '').toLowerCase().trim();

    // 1. Health status
    if (!subpath || subpath === 'health' || subpath === 'status') {
      return NextResponse.json({
        success: true,
        service: 'postsprint-social-gateway',
        status: 'operational',
        version: '2.0.0'
      });
    }

    // 2. Analytics overview
    if (subpath === 'analytics' || subpath === 'overview') {
      const overview = await db.getAnalyticsOverview();
      return NextResponse.json({
        success: true,
        overview: overview.summary,
        timeSeries: overview.timeSeries,
        recentPosts: overview.recentPosts,
        topLinks: overview.topLinks
      });
    }

    // 3. Connected accounts list
    if (subpath === 'accounts' || subpath === 'connected') {
      const accounts = await db.getAllConnectedAccounts();
      return NextResponse.json({
        success: true,
        accounts
      });
    }

    // 4. Comments stream
    if (subpath === 'comments') {
      const comments = await db.getComments();
      return NextResponse.json({
        success: true,
        comments
      });
    }

    return NextResponse.json({ success: false, error: `Unknown subpath: ${subpath}` }, { status: 404 });
  } catch (err) {
    console.error('[Social GET Error]', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { searchParams } = new URL(request.url);
    const subpath = (searchParams.get('subpath') || '').toLowerCase().trim();
    const body = await request.json().catch(() => ({}));

    // 1. Shortlink creation
    if (subpath === 'link' || subpath === 'shortlink') {
      const originalUrl = body.originalUrl || body.destinationUrl || body.url;
      if (!originalUrl) {
        return NextResponse.json({ success: false, message: 'originalUrl is required' }, { status: 400 });
      }

      const link = await db.createShortlink({
        originalUrl,
        title: body.title || 'PostSprint Shortlink',
        platform: body.platform || 'all'
      });

      return NextResponse.json({
        success: true,
        link
      });
    }

    // 2. Reply to comment
    if (subpath === 'comments/reply' || subpath === 'reply') {
      const { commentId, replyText } = body;
      if (!commentId || !replyText) {
        return NextResponse.json({ success: false, message: 'commentId and replyText are required' }, { status: 400 });
      }

      const reply = await db.replyToComment(commentId, replyText);
      return NextResponse.json({
        success: true,
        reply
      });
    }

    // 3. Live publish post
    if (subpath === 'publish' || subpath === 'post') {
      const post = await db.savePublishedPost({
        content: body.content || body.caption || '',
        platforms: body.platforms || ['all'],
        mediaUrls: body.mediaUrls || [],
        status: 'published',
        publishedAt: new Date().toISOString()
      });

      return NextResponse.json({
        success: true,
        message: 'Post published successfully across selected platforms',
        post
      });
    }

    return NextResponse.json({ success: false, error: `Unknown subpath: ${subpath}` }, { status: 404 });
  } catch (err) {
    console.error('[Social POST Error]', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
