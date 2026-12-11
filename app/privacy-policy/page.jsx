import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — PostSprint AI | Dev Pattern Labs',
  description: 'Official Privacy Policy for PostSprint AI (postsprintai.devpatternlabs.com) by Dev Pattern Labs.'
};

export default function PrivacyPolicyPage() {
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
          <div className="eyebrow" style={{ fontSize: 10 }}>LEGAL &amp; PRIVACY POLICY</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>Privacy Policy — PostSprint AI</h1>
          <p><strong>Effective Date:</strong> December 2026 | <strong>Owner:</strong> Dev Pattern Labs</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>1. Information We Collect &amp; Process</h2>
          <p>When you connect social accounts or analyze your business domain using PostSprint AI (<code>https://postsprintai.devpatternlabs.com</code>), we process only authorized public website metadata, workspace profile information, encrypted OAuth 2.0 access/refresh tokens, scheduled post drafts, and aggregated link click counts.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>2. How OAuth Tokens Are Protected</h2>
          <p>We never ask for or store social media passwords. OAuth tokens obtained from Meta (Facebook &amp; Instagram), Google/YouTube, LinkedIn, TikTok, Pinterest, and X are encrypted at rest and used strictly to display account connection status and publish content you explicitly approve or schedule.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>3. Data Sharing &amp; Isolation</h2>
          <p>Workspace business data is isolated per customer and is never shared with or used to generate content for other customers.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>4. Data Deletion &amp; Contact</h2>
          <p>You can disconnect any social account at any time inside the dashboard or request complete workspace deletion by following our <Link href="/data-deletion" style={{ color: '#2563eb', textDecoration: 'underline' }}>Data Deletion Instructions</Link> or emailing <a href="mailto:hello@devpatternlabs.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>hello@devpatternlabs.com</a>.</p>
        </article>
      </main>
    </div>
  );
}
