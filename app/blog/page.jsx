'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Copy, ExternalLink, ShieldCheck } from 'lucide-react';

export default function BlogPage() {
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Developer manual link copied to clipboard!');
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="DPL Social AI" style={{ width: 34, height: 34 }} />
            <span>dpl<span>social ai</span></span>
          </Link>
          <div className="nav-cta">
            <Link href="/dashboard" className="btn btn-primary btn-sm">
              Open Studio Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="wrap" style={{ maxWidth: 880, padding: '48px 0 80px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#2563eb', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        <article style={{ background: '#ffffff', borderRadius: 24, border: '1px solid #e2e8f0', padding: '48px 40px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
          <div className="eyebrow" style={{ fontSize: 11 }}>OFFICIAL 7-PLATFORM INTEGRATION MANUAL · 2026</div>
          <h1 style={{ fontSize: 36, lineHeight: 1.2, margin: '14px 0 16px', color: '#0f172a' }}>
            The Complete 2026 Guide to Connecting Instagram, Facebook, LinkedIn, YouTube, TikTok, Pinterest &amp; X to DPL Social AI
          </h1>
          <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>
            Step-by-step developer and agency setup manual detailing official REST APIs, OAuth 2.0 PKCE scopes, webhook callback URIs, and permanent token management for all 7 supported social platforms.
          </p>

          <div style={{ display: 'flex', gap: 16, alignItems: 'center', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', padding: '14px 0', marginBottom: 32, fontSize: 12, color: '#64748b', flexWrap: 'wrap' }}>
            <span>By <strong>Dev Pattern Labs Engineering Team</strong></span>
            <span>·</span>
            <span>15 min read</span>
            <span>·</span>
            <span style={{ color: '#059669', fontWeight: 700 }}>Official Zero-Password Architecture</span>
          </div>

          <div style={{ display: 'grid', gap: 32, fontSize: 15, lineHeight: 1.8, color: '#334155' }}>
            {/* 1. Core Architecture */}
            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>1. Unified 7-Platform Integration Framework</h2>
              <p>
                DPL Social AI builds on official platform APIs only. We enforce complete data isolation across multi-tenant workspaces, support human-in-the-loop approval workflows, and never ask users for social account passwords.
              </p>
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0', margin: '16px 0' }}>
                <strong style={{ display: 'block', marginBottom: 8, color: '#173b70' }}>Production OAuth Callback Endpoints (Per Platform):</strong>
                <div>• Meta (Instagram &amp; Facebook): <code>https://postsprint.devpatternlabs.com/api/integrations/meta/callback</code></div>
                <div>• YouTube (Google Cloud): <code>https://postsprint.devpatternlabs.com/api/integrations/youtube/callback</code></div>
                <div>• LinkedIn Organization: <code>https://postsprint.devpatternlabs.com/api/integrations/linkedin/callback</code></div>
                <div>• TikTok Content Posting: <code>https://postsprint.devpatternlabs.com/api/integrations/tiktok/callback</code></div>
                <div>• Pinterest Business: <code>https://postsprint.devpatternlabs.com/api/integrations/pinterest/callback</code></div>
                <div>• X (OAuth 2.0 PKCE): <code>https://postsprint.devpatternlabs.com/api/integrations/x/callback</code></div>
              </div>
            </section>

            {/* 2. Instagram Professional */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>2. Instagram (Professional Accounts)</h2>
              <p>
                <strong>Account Type:</strong> Instagram Professional (Business or Creator) accounts linked to a Meta Facebook Page.<br />
                <strong>Capabilities:</strong> Single image/video posts, multi-slide carousels, supported Reels, and engagement insights.<br />
                <strong>API Product:</strong> Meta Instagram Graph API (Free tier $0.00/month).<br />
                <strong>Required Scopes:</strong> <code>instagram_basic</code>, <code>instagram_content_publish</code>, <code>instagram_manage_insights</code>, <code>instagram_manage_comments</code>.<br />
                <strong>Token Lifecycle:</strong> 60-day long-lived access token exchanged via Meta's <code>fb_exchange_token</code> endpoint.
              </p>
            </section>

            {/* 3. Facebook Pages */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>3. Facebook (Pages)</h2>
              <p>
                <strong>Account Type:</strong> Facebook Pages with Admin or Content Creator permissions.<br />
                <strong>Capabilities:</strong> Text updates, photo posts, video uploads, reels, and page-level analytics.<br />
                <strong>API Product:</strong> Meta Graph API v21.0 (Free $0.00/month).<br />
                <strong>Required Scopes:</strong> <code>pages_show_list</code>, <code>pages_read_engagement</code>, <code>pages_manage_posts</code>, <code>publish_video</code>.<br />
                <strong>Note:</strong> Personal Facebook profiles cannot be used for automated scheduling per Meta Developer Policy.
              </p>
            </section>

            {/* 4. LinkedIn Organization */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>4. LinkedIn (Organization Company Pages)</h2>
              <p>
                <strong>Account Type:</strong> LinkedIn Company Pages where user holds Super Admin or Content Admin role.<br />
                <strong>Capabilities:</strong> Article posts, image shares, native video uploads, and organization analytics.<br />
                <strong>API Product:</strong> LinkedIn Community Management API &amp; Member Data Portability API.<br />
                <strong>Required Scopes:</strong> <code>w_organization_social</code>, <code>r_organization_social</code>, <code>rw_organization_admin</code>.<br />
                <strong>Token Lifecycle:</strong> 60-day OAuth 2.0 token refreshed automatically.
              </p>
            </section>

            {/* 5. YouTube Channels */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>5. YouTube (Channels)</h2>
              <p>
                <strong>Account Type:</strong> Google YouTube Brand or Creator Channels.<br />
                <strong>Capabilities:</strong> YouTube Shorts, landscape video uploads, metadata management (titles, descriptions, tags), and analytics.<br />
                <strong>API Product:</strong> Google Cloud YouTube Data API v3 (Free 10,000 units/day quota).<br />
                <strong>Required Scopes:</strong> <code>https://www.googleapis.com/auth/youtube.upload</code>, <code>https://www.googleapis.com/auth/youtube.readonly</code>.<br />
                <strong>Token Lifecycle:</strong> Permanent offline refresh token stored with AES-256-GCM encryption.
              </p>
            </section>

            {/* 6. TikTok Authorized Accounts */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>6. TikTok (Authorized Accounts)</h2>
              <p>
                <strong>Account Type:</strong> TikTok Creator or Business Accounts.<br />
                <strong>Capabilities:</strong> Direct photo/video publishing and audience engagement metrics.<br />
                <strong>API Product:</strong> TikTok Content Posting API via TikTok for Developers.<br />
                <strong>Required Scopes:</strong> <code>video.upload</code>, <code>video.publish</code>, <code>user.info.basic</code>.
              </p>
            </section>

            {/* 7. Pinterest Business Accounts */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>7. Pinterest (Business Accounts)</h2>
              <p>
                <strong>Account Type:</strong> Pinterest Business accounts with claimed website domain.<br />
                <strong>Capabilities:</strong> Board creation, Pin creation (images and videos), link destination tracking, and analytics.<br />
                <strong>API Product:</strong> Pinterest API v5.<br />
                <strong>Required Scopes:</strong> <code>boards:read</code>, <code>boards:write</code>, <code>pins:read</code>, <code>pins:write</code>.
              </p>
            </section>

            {/* 8. X Authorized Accounts */}
            <section>
              <h2 style={{ fontSize: 22, marginBottom: 10, color: '#0f172a' }}>8. X (Authorized Accounts)</h2>
              <p>
                <strong>Account Type:</strong> Verified or authorized X handles.<br />
                <strong>Capabilities:</strong> Single tweets, multi-tweet threads, media attachments, and post analytics.<br />
                <strong>API Product:</strong> X Developer Portal API v2.<br />
                <strong>Required Scopes:</strong> <code>tweet.read</code>, <code>tweet.write</code>, <code>users.read</code>, <code>offline.access</code>.
              </p>
            </section>

            {/* 9. Support */}
            <section style={{ background: '#eff6ff', borderRadius: 16, border: '1px solid #bfdbfe', padding: 24 }}>
              <h3 style={{ fontSize: 18, color: '#1e40af', margin: '0 0 8px' }}>
                Need Help with Developer App Verification?
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 14, color: '#1e3a8a' }}>
                Dev Pattern Labs engineers provide white-glove assistance with OAuth consent screens, Business Verification documents, and webhook routing.
              </p>
              <a href="mailto:hello@devpatternlabs.com" className="btn btn-primary btn-sm">
                Contact Engineering Support (hello@devpatternlabs.com)
              </a>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
