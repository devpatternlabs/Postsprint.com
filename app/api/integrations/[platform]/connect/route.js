import { NextResponse } from 'next/server';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

function getOrigin(request) {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || 'postsprintai.devpatternlabs.com';
  const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https');
  return process.env.APP_URL ? process.env.APP_URL.replace(/\/$/, '') : `${proto}://${host}`;
}

function generatePkce() {
  const verifier = crypto.randomBytes(32).toString('base64url');
  const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
  return { verifier, challenge };
}

export async function GET(request, { params }) {
  const rawPlatform = (params?.platform || '').toLowerCase().trim();
  const platform = (rawPlatform === 'facebook' || rawPlatform === 'instagram') ? 'meta' : rawPlatform;
  const origin = getOrigin(request);

  const state = `${platform}_${crypto.randomBytes(16).toString('hex')}`;
  const pkce = generatePkce();
  let authUrl = '';

  if (platform === 'meta') {
    const appId = (process.env.META_APP_ID || '').trim();
    if (!appId) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=meta`);
    }
    const redirectUri = `${origin}/api/integrations/meta/callback`;
    const scopes = process.env.META_SCOPES || 'pages_show_list,pages_read_engagement,pages_manage_posts,instagram_basic,instagram_content_publish';
    const url = new URL('https://www.facebook.com/v21.0/dialog/oauth');
    url.searchParams.set('client_id', appId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', scopes);
    url.searchParams.set('auth_type', 'rerequest');
    url.searchParams.set('state', state);
    authUrl = url.toString();
  } else if (platform === 'youtube') {
    const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=youtube`);
    }
    const redirectUri = `${origin}/api/integrations/youtube/callback`;
    const scopes = 'openid https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly';
    const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', scopes);
    url.searchParams.set('access_type', 'offline');
    url.searchParams.set('prompt', 'consent select_account');
    url.searchParams.set('include_granted_scopes', 'true');
    url.searchParams.set('state', state);
    authUrl = url.toString();
  } else if (platform === 'linkedin') {
    const clientId = (process.env.LINKEDIN_CLIENT_ID || '').trim();
    if (!clientId) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=linkedin`);
    }
    const redirectUri = `${origin}/api/integrations/linkedin/callback`;
    const url = new URL('https://www.linkedin.com/oauth/v2/authorization');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('scope', 'openid profile email w_member_social w_organization_social r_organization_social rw_organization_admin');
    url.searchParams.set('state', state);
    authUrl = url.toString();
  } else if (platform === 'tiktok') {
    const clientKey = (process.env.TIKTOK_CLIENT_KEY || '').trim();
    if (!clientKey) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=tiktok`);
    }
    const redirectUri = `${origin}/api/integrations/tiktok/callback`;
    const url = new URL('https://www.tiktok.com/v2/auth/authorize/');
    url.searchParams.set('client_key', clientKey);
    url.searchParams.set('scope', 'user.info.basic,video.upload,video.publish');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('state', state);
    url.searchParams.set('code_challenge', pkce.challenge);
    url.searchParams.set('code_challenge_method', 'S256');
    authUrl = url.toString();
  } else if (platform === 'pinterest') {
    const clientId = (process.env.PINTEREST_APP_ID || '').trim();
    if (!clientId) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=pinterest`);
    }
    const redirectUri = `${origin}/api/integrations/pinterest/callback`;
    const url = new URL('https://www.pinterest.com/oauth/');
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', 'boards:read,boards:write,pins:read,pins:write,user_accounts:read');
    url.searchParams.set('state', state);
    authUrl = url.toString();
  } else if (platform === 'x') {
    const clientId = (process.env.X_CLIENT_ID || '').trim();
    if (!clientId) {
      return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_setup=x`);
    }
    const redirectUri = `${origin}/api/integrations/x/callback`;
    const url = new URL('https://twitter.com/i/oauth2/authorize');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('scope', 'tweet.read tweet.write users.read offline.access');
    url.searchParams.set('state', state);
    url.searchParams.set('code_challenge', pkce.challenge);
    url.searchParams.set('code_challenge_method', 'S256');
    authUrl = url.toString();
  } else {
    return NextResponse.redirect(`${origin}/dashboard?tab=channels&oauth_error=Unsupported+platform`);
  }

  const response = NextResponse.redirect(authUrl);
  response.cookies.set('dpl_oauth_state', JSON.stringify({ state, platform, verifier: pkce.verifier }), {
    httpOnly: true,
    sameSite: 'lax',
    secure: origin.startsWith('https://'),
    maxAge: 600,
    path: '/'
  });
  return response;
}
