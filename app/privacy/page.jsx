import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="PostSprint AI" style={{ width: 34, height: 34 }} />
            <span>post<span>sprint ai</span></span>
          </Link>
          <div className="nav-cta">
            <Link href="/dashboard" className="btn btn-primary btn-sm">
              Open Studio Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="wrap" style={{ maxWidth: 840, padding: '48px 0 80px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#2563eb', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        <article style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 40, lineHeight: 1.8, fontSize: 15, color: '#334155' }}>
          <div className="eyebrow" style={{ fontSize: 10 }}>LEGAL &amp; COMPLIANCE</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>Privacy Policy</h1>
          <p><strong>Effective Date:</strong> December 2026 | <strong>Last Updated:</strong> December 2026</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>1. Overview</h2>
          <p>PostSprint AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), developed under Dev Pattern Labs, provides website business intelligence, plan-based 30-day content calendars, AI Script Studio generation, and multi-platform scheduling across Instagram, Facebook, LinkedIn, YouTube, TikTok, Pinterest, and X.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>2. Information We Process</h2>
          <p>We process account identification information, encrypted OAuth 2.0 access tokens for authorized social platforms (never social media passwords), website business metadata, content concepts/scripts, scheduled posts, and shortlink click analytics.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>3. Contact &amp; Data Deletion Inquiries</h2>
          <p>For privacy questions or workspace data deletion requests, contact our engineering team at:</p>
          <p><strong>Email:</strong> <a href="mailto:hello@devpatternlabs.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>hello@devpatternlabs.com</a></p>
          <p><strong>Product:</strong> PostSprint AI (postsprintai.devpatternlabs.com)</p>
        </article>
      </main>
    </div>
  );
}
