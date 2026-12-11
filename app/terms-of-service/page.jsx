import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service — PostSprint AI | Dev Pattern Labs',
  description: 'Official Terms of Service for PostSprint AI (postsprintai.devpatternlabs.com) by Dev Pattern Labs.'
};

export default function TermsOfServicePage() {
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
          <div className="eyebrow" style={{ fontSize: 10 }}>LEGAL &amp; TERMS OF SERVICE</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>Terms of Service — PostSprint AI</h1>
          <p><strong>Effective Date:</strong> December 2026 | <strong>Owner:</strong> Dev Pattern Labs</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>1. Acceptance of Terms</h2>
          <p>By accessing or using PostSprint AI (<code>https://postsprintai.devpatternlabs.com</code>), operated by Dev Pattern Labs, you agree to these Terms of Service and our Privacy Policy.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>2. Service Scope</h2>
          <p>PostSprint AI provides AI-assisted business intelligence analysis, plan-based 30-day content calendars, scene-by-scene script generation, human approval workflows, and official OAuth 2.0 integrations for authorized social accounts across Instagram, Facebook, LinkedIn, YouTube, TikTok, Pinterest, and X.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>3. Third-Party Platform Compliance</h2>
          <p>All social media authorizations occur exclusively via official platform OAuth 2.0 flows. PostSprint AI never requests or stores your social account passwords. Users must comply with the official policies of Meta (Facebook &amp; Instagram), Google/YouTube API Services Terms, LinkedIn Developer Terms, TikTok Developer Policies, Pinterest Terms, and X Developer Policies.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>4. Content Ownership &amp; Acceptable Use</h2>
          <p>You retain 100% ownership of all original content, media assets, scripts, and captions created or scheduled through your workspace. You agree not to upload copyrighted material without authorization or engage in automated spam.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>5. Support &amp; Data Deletion</h2>
          <p>For billing, legal notices, or workspace deletion requests, contact Dev Pattern Labs at <a href="mailto:hello@devpatternlabs.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>hello@devpatternlabs.com</a>, or review our <Link href="/data-deletion" style={{ color: '#2563eb', textDecoration: 'underline' }}>Data Deletion Instructions</Link>.</p>
        </article>
      </main>
    </div>
  );
}
