import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
          <div className="eyebrow" style={{ fontSize: 10 }}>TERMS &amp; CONDITIONS</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>Terms of Service</h1>
          <p><strong>Effective Date:</strong> December 2026 | <strong>Last Updated:</strong> December 2026</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>1. Acceptance of Terms</h2>
          <p>By accessing or using PostSprint AI (postsprintai.devpatternlabs.com) by Dev Pattern Labs, you agree to be bound by these Terms.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>2. Official API &amp; Platform Compliance</h2>
          <p>Users must comply with the official terms and community guidelines of Meta (Instagram &amp; Facebook), LinkedIn, YouTube, TikTok, Pinterest, and X. You retain full ownership of all original content you create, schedule, or publish.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>3. Contact Information</h2>
          <p>For questions regarding terms, billing, or accounts, contact:</p>
          <p><strong>Email:</strong> <a href="mailto:hello@devpatternlabs.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>hello@devpatternlabs.com</a> (Dev Pattern Labs Official Support)</p>
        </article>
      </main>
    </div>
  );
}
