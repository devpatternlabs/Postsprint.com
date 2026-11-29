'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Copy, ExternalLink, ShieldCheck } from 'lucide-react';

export default function BlogPage() {
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Guide link copied to clipboard!');
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="PostSprint" style={{ width: 34, height: 34 }} />
            <span>post<span>sprint</span></span>
          </Link>
          <div className="nav-cta">
            <Link href="/dashboard" className="btn btn-primary btn-sm">
              Open Studio Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="wrap" style={{ maxWidth: 880, padding: '48px 0 80px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1465f4', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        <article style={{ background: '#ffffff', borderRadius: 24, border: '1px solid #e2e8f0', padding: '48px 40px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
          <div className="eyebrow" style={{ fontSize: 11 }}>OFFICIAL INTEGRATION &amp; DEVELOPER MANUAL · 2026</div>
          <h1 style={{ fontSize: 36, lineHeight: 1.2, margin: '14px 0 16px' }}>
            The Complete 2026 Guide to Connecting Facebook, Instagram, Threads, YouTube &amp; WhatsApp to PostSprint
          </h1>
          <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>
            Step-by-step developer and creator guide to setting up official API connections, developer console apps, OAuth scopes, webhook redirect URIs, and transparent cost breakdowns for all 5 platforms.
          </p>

          <div style={{ display: 'flex', gap: 16, alignItems: 'center', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', padding: '14px 0', marginBottom: 32, fontSize: 12, color: '#64748b' }}>
            <span>By <strong>DevPatternLabs Engineering Team</strong></span>
            <span>·</span>
            <span>12 min read</span>
            <span>·</span>
            <span style={{ color: '#059669', fontWeight: 700 }}>$0.00 Platform API Tier</span>
          </div>

          <div style={{ display: 'grid', gap: 28, fontSize: 15, lineHeight: 1.8, color: '#334155' }}>
            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>1. Unified Multi-Platform API Architecture</h2>
              <p>
                Connecting social media platforms directly through official REST APIs gives your agency, business, or creator brand permanent publishing stability, real-time analytics sync, and centralized multi-platform comment management — without the account suspension hazards of unofficial scrapers.
              </p>
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0', margin: '16px 0' }}>
                <strong style={{ display: 'block', marginBottom: 8, color: '#1e40af' }}>Universal Developer Endpoints:</strong>
                <div>• Universal OAuth Redirect URI: <code>https://postsprint.devpatternlabs.com/api/social?subpath=callback</code></div>
                <div>• Centralized Inbound Webhook: <code>https://postsprint.devpatternlabs.com/api/social?subpath=webhook</code></div>
              </div>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>2. Facebook Pages &amp; Groups (Meta Graph API)</h2>
              <p>Meta charges zero dollars ($0.00) for Page and Group management APIs. Required scopes include <code>pages_show_list</code>, <code>pages_read_engagement</code>, <code>pages_manage_posts</code>, <code>publish_video</code>, and <code>pages_manage_engagement</code>.</p>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>3. Instagram Professional (Instagram Graph API)</h2>
              <p>Requires an Instagram Professional (Business or Creator) account linked to your Facebook Page in Meta Business Suite. Direct publishing of photos, carousels, and Reels without notification prompt friction.</p>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>4. Meta Threads API</h2>
              <p>Meta's official Threads API supports up to 250 published threads per rolling 24-hour window per account with reply management.</p>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>5. YouTube Data API v3 (Google Cloud Console)</h2>
              <p>Google Cloud provides 10,000 units/day free quota (~6 video uploads/day). Scopes include <code>youtube.upload</code>, <code>youtube.readonly</code>, and <code>youtube.force-ssl</code>. Free quota expansions can be requested directly from Google.</p>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>6. WhatsApp Business Cloud API</h2>
              <p>First 1,000 user-initiated service conversations each month are 100% free. Broadcast templates incur small micro-fees billed directly through Meta Business Manager.</p>
            </section>

            <section>
              <h2 style={{ fontSize: 24, marginBottom: 12, color: '#0f172a' }}>7. Dedicated Engineering &amp; Launch Support</h2>
              <div style={{ background: '#eff6ff', padding: 24, borderRadius: 16, border: '1px solid #bfdbfe' }}>
                <h4 style={{ color: '#1e3a8a', marginBottom: 8 }}>Need Help Connecting Your Live Accounts?</h4>
                <p style={{ color: '#1e40af', marginBottom: 12 }}>
                  Our dedicated engineering and launch team at DevPatternLabs is available to assist with developer approvals, OAuth troubleshooting, and custom domain setup.
                </p>
                <div><strong>Support Reachout:</strong> <a href="mailto:hello@devpatternlabs.com" style={{ textDecoration: 'underline', color: '#1d4ed8' }}>hello@devpatternlabs.com</a> (24-Hour SLA)</div>
                <div><strong>Primary Admin:</strong> <code>devpatternlabs@gmail.com</code></div>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
