import { NextResponse } from 'next/server';
const facebook = require('../../../../../lib/facebook');
const youtube = require('../../../../../lib/youtube');
const db = require('../../../../../lib/db');

export const dynamic = 'force-dynamic';

function getOrigin(request) {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || 'postsprintai.devpatternlabs.com';
  const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https');
  return process.env.APP_URL ? process.env.APP_URL.replace(/\/$/, '') : `${proto}://${host}`;
}

export async function GET(request, { params }) {
  const rawPlatform = (params?.platform || '').toLowerCase().trim();
  const platform = (rawPlatform === 'facebook' || rawPlatform === 'instagram') ? 'meta' : rawPlatform;
  const origin = getOrigin(request);
  const { searchParams } = new URL(request.url);

  const code = searchParams.get('code');
  const stateParam = searchParams.get('state');
  const oauthError = searchParams.get('error_description') || searchParams.get('error') || searchParams.get('error_reason');

  if (oauthError) {
    return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_error=${encodeURIComponent(oauthError)}`);
  }

  // Validate single-use OAuth state cookie
  const cookieRaw = request.cookies.get('dpl_oauth_state')?.value;
  let storedState = null;
  if (cookieRaw) {
    try {
      storedState = JSON.parse(cookieRaw);
    } catch (e) {}
  }

  if (!code || !storedState || storedState.state !== stateParam) {
    return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_error=${encodeURIComponent('Invalid or expired OAuth state. Please try connecting again.')}`);
  }

  try {
    if (platform === 'meta') {
      const redirectUri = `${origin}/api/integrations/meta/callback`;
      const { pages, userAccessToken, userProfile } = await facebook.exchangeMetaCode({ code, redirectUri });

      if (Array.isArray(pages) && pages.length > 0) {
        for (const page of pages) {
          await db.upsertSocialAccount({
            platform: 'facebook',
            externalId: page.id,
            displayName: page.name,
            avatarUrl: page.avatarUrl,
            accessToken: page.accessToken,
            pageId: page.id,
            scopes: ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts']
          });

          if (page.instagramAccount?.id) {
            await db.upsertSocialAccount({
              platform: 'instagram',
              externalId: page.instagramAccount.id,
              displayName: `@${page.instagramAccount.username || page.instagramAccount.name}`,
              avatarUrl: page.instagramAccount.avatarUrl,
              accessToken: page.accessToken,
              scopes: ['instagram_basic', 'instagram_content_publish']
            });
          }
        }
      } else if (userAccessToken) {
        await db.upsertSocialAccount({
          platform: 'facebook',
          externalId: userProfile?.id || `fb_${Date.now()}`,
          displayName: userProfile?.name || 'Facebook Connected Account',
          avatarUrl: userProfile?.avatarUrl || null,
          accessToken: userAccessToken,
          scopes: ['pages_show_list']
        });
      }
    } else if (platform === 'youtube') {
      const redirectUri = `${origin}/api/integrations/youtube/callback`;
      const oauthResult = await youtube.exchangeGoogleCode({ code, redirectUri });
      await db.upsertSocialAccount({
        platform: 'youtube',
        externalId: oauthResult.channelId,
        displayName: oauthResult.channelTitle,
        avatarUrl: oauthResult.channelAvatarUrl,
        accessToken: oauthResult.accessToken,
        refreshToken: oauthResult.refreshToken,
        expiresAt: oauthResult.expiresAt,
        scopes: ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly']
      });
    } else if (platform === 'linkedin') {
      const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          redirect_uri: `${origin}/api/integrations/linkedin/callback`,
          client_id: (process.env.LINKEDIN_CLIENT_ID || '').trim(),
          client_secret: (process.env.LINKEDIN_CLIENT_SECRET || '').trim()
        })
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) {
        throw new Error(tokenData.error_description || 'LinkedIn token exchange failed');
      }
      const meRes = await fetch('https://api.linkedin.com/v2/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` }
      });
      const me = meRes.ok ? await meRes.json() : {};
      await db.upsertSocialAccount({
        platform: 'linkedin',
        externalId: me.sub || `li_${Date.now()}`,
        displayName: me.name || 'LinkedIn Organization',
        avatarUrl: me.picture || null,
        accessToken: tokenData.access_token,
        expiresAt: tokenData.expires_in ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString() : null,
        scopes: ['w_organization_social', 'r_organization_social']
      });
    } else if (platform === 'tiktok') {
      const tokenRes = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_key: (process.env.TIKTOK_CLIENT_KEY || '').trim(),
          client_secret: (process.env.TIKTOK_CLIENT_SECRET || '').trim(),
          code,
          grant_type: 'authorization_code',
          redirect_uri: `${origin}/api/integrations/tiktok/callback`,
          code_verifier: storedState.verifier || ''
        })
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) {
        throw new Error(tokenData.error_description || 'TikTok token exchange failed');
      }
      await db.upsertSocialAccount({
        platform: 'tiktok',
        externalId: tokenData.open_id || `tt_${Date.now()}`,
        displayName: 'TikTok Authorized Creator',
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token || null,
        expiresAt: tokenData.expires_in ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString() : null,
        scopes: ['user.info.basic', 'video.upload', 'video.publish']
      });
    } else if (platform === 'pinterest') {
      const authHeader = Buffer.from(`${(process.env.PINTEREST_APP_ID || '').trim()}:${(process.env.PINTEREST_APP_SECRET || '').trim()}`).toString('base64');
      const tokenRes = await fetch('https://api.pinterest.com/v5/oauth/token', {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${authHeader}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          redirect_uri: `${origin}/api/integrations/pinterest/callback`
        })
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) {
        throw new Error(tokenData.message || 'Pinterest token exchange failed');
      }
      await db.upsertSocialAccount({
        platform: 'pinterest',
        externalId: `pin_${Date.now()}`,
        displayName: 'Pinterest Business Account',
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token || null,
        scopes: ['boards:read', 'boards:write', 'pins:read', 'pins:write']
      });
    } else if (platform === 'x') {
      const authHeader = Buffer.from(`${(process.env.X_CLIENT_ID || '').trim()}:${(process.env.X_CLIENT_SECRET || '').trim()}`).toString('base64');
      const tokenRes = await fetch('https://api.twitter.com/2/oauth2/token', {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${authHeader}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          code,
          grant_type: 'authorization_code',
          redirect_uri: `${origin}/api/integrations/x/callback`,
          code_verifier: storedState.verifier || ''
        })
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) {
        throw new Error(tokenData.error_description || 'X token exchange failed');
      }
      await db.upsertSocialAccount({
        platform: 'x',
        externalId: `x_${Date.now()}`,
        displayName: 'X Authorized Account',
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token || null,
        scopes: ['tweet.read', 'tweet.write', 'users.read']
      });
    }

    const res = NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_connected=${encodeURIComponent(platform)}`);
    res.cookies.delete('dpl_oauth_state');
    return res;
  } catch (err) {
    console.error(`[OAuth Callback Error - ${platform}]`, err.message);
    return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_error=${encodeURIComponent(err.message)}`);
  }
}
