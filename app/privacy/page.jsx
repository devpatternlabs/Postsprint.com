import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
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

      <main className="wrap" style={{ maxWidth: 840, padding: '48px 0 80px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1465f4', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        <article style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 40, lineHeight: 1.8, fontSize: 15, color: '#334155' }}>
          <div className="eyebrow" style={{ fontSize: 10 }}>LEGAL &amp; COMPLIANCE</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>Privacy Policy</h1>
          <p><strong>Effective Date:</strong> November 2026 | <strong>Last Updated:</strong> November 2026</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>1. Overview</h2>
          <p>PostSprint ("we," "our," or "us") provides social media optimization, website brand auditing, 30-day script generation, and multi-platform publishing. We connect directly to official developer APIs provided by Meta, Google, and WhatsApp.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>2. Information We Process</h2>
          <p>We process account identification information, OAuth access tokens for connected social platforms, post captions, scheduled media, and shortlink click analytics. OAuth tokens are stored using AES-256 encryption in PostgreSQL.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>3. Contact &amp; Privacy Inquiries</h2>
          <p>For questions or data deletion requests, contact our legal and engineering team at:</p>
          <p><strong>Email:</strong> <a href="mailto:hello@devpatternlabs.com" style={{ color: '#1465f4', textDecoration: 'underline' }}>hello@devpatternlabs.com</a> (DevPatternLabs Official Support)</p>
          <p><strong>Service:</strong> PostSprint Social Studio</p>
        </article>
      </main>
    </div>
  );
}
