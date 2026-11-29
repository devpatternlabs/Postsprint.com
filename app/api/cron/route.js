import { NextResponse } from 'next/server';
const db = require('../../../lib/db');
const publisher = require('../../../lib/publisher');

export const dynamic = 'force-dynamic';

export async function GET(request) {
  return handleCron(request);
}

export async function POST(request) {
  return handleCron(request);
}

async function handleCron(request) {
  const startTime = Date.now();
  try {
    const authHeader = request.headers.get('authorization') || '';
    const cronSecret = process.env.CRON_SECRET;
    const isVercelCron = Boolean(request.headers.get('x-vercel-cron'));
    const url = new URL(request.url);
    const secretQuery = url.searchParams.get('secret');

    const isSecretMatch = cronSecret && (authHeader === `Bearer ${cronSecret}` || secretQuery === cronSecret);

    // In Next.js Vercel environment, allow Vercel crons or secret or dev
    if (!isVercelCron && !isSecretMatch && process.env.NODE_ENV === 'production' && cronSecret) {
      return NextResponse.json({ success: false, error: 'Unauthorized cron trigger' }, { status: 401 });
    }

    const duePosts = await db.getDueScheduledPosts();
    if (!duePosts || duePosts.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No due scheduled posts to process.',
        processed: 0,
        elapsedMs: Date.now() - startTime
      });
    }

    const executionResults = [];
    for (const post of duePosts) {
      const claimed = await db.claimPostForPublishing(post.id);
      if (!claimed) continue;

      const targetsToPublish = (post.targets && post.targets.length > 0)
        ? post.targets.filter(t => t.status !== 'published')
        : (post.platforms || ['Facebook']).map(p => ({ platform: p.toLowerCase() }));

      const platformNames = targetsToPublish.map(t => {
        const name = t.platform || 'facebook';
        return name.charAt(0).toUpperCase() + name.slice(1);
      });

      if (platformNames.length === 0) {
        await db.finalizePostStatus(post.id, { results: [] });
        continue;
      }

      let pubResult = { success: false, results: [] };
      try {
        pubResult = await publisher.publishToAllPlatforms({
          postId: post.id,
          platforms: platformNames,
          title: post.title || post.caption?.slice(0, 60) || 'Scheduled Post',
          caption: post.caption,
          hashtags: post.hashtags || '',
          type: post.type || 'Post',
          mediaUrl: post.mediaUrl,
          userId: post.userId || 'usr_devpatternlabs'
        });
      } catch (err) {
        pubResult = {
          success: false,
          results: platformNames.map(p => ({ platform: p, success: false, error: err.message }))
        };
      }

      await db.finalizePostStatus(post.id, { results: pubResult.results });
      executionResults.push({
        postId: post.id,
        title: post.title,
        results: pubResult.results
      });
    }

    return NextResponse.json({
      success: true,
      processed: executionResults.length,
      elapsedMs: Date.now() - startTime,
      posts: executionResults
    });
  } catch (err) {
    console.error('[App API Cron Error]', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
