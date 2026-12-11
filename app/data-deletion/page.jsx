import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'User Data Deletion Instructions — PostSprint AI | Dev Pattern Labs',
  description: 'How to disconnect connected social accounts and delete all user data from PostSprint AI.'
};

export default function DataDeletionPage() {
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
          <div className="eyebrow" style={{ fontSize: 10 }}>COMPLIANCE &amp; PRIVACY</div>
          <h1 style={{ fontSize: 32, margin: '12px 0 20px', color: '#0f172a' }}>User Data Deletion Instructions</h1>
          <p>PostSprint AI by Dev Pattern Labs respects your privacy and complies with Meta, Google, LinkedIn, TikTok, Pinterest, and X platform data deletion standards.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>Method 1: Instant Disconnect in Dashboard</h2>
          <p>1. Open <Link href="/dashboard?tab=channels" style={{ color: '#2563eb', textDecoration: 'underline' }}>Dashboard &rarr; 7 Platforms</Link>.<br />2. Click <strong>Disconnect</strong> on any connected account to revoke stored access tokens immediately.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>Method 2: Revoke Access via Meta Settings</h2>
          <p>1. Go to your Facebook Account Settings &rarr; <strong>Security and Login</strong> &rarr; <strong>Apps and Websites</strong>.<br />2. Locate <strong>PostSprint AI</strong> and click <strong>Remove</strong>.</p>

          <h2 style={{ fontSize: 20, margin: '24px 0 10px', color: '#0f172a' }}>Method 3: Request Full Workspace Erasure</h2>
          <p>Email <a href="mailto:hello@devpatternlabs.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>hello@devpatternlabs.com</a> with the subject line <code>Data Deletion Request</code> and your registered email or workspace ID. All associated tokens, posts, and logs are permanently purged within 48 hours.</p>
        </article>
      </main>
    </div>
  );
}
