'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, CheckCircle2, Send } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '7-Platform API Setup', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/social?subpath=contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.message || 'Could not submit inquiry. Please email hello@devpatternlabs.com directly.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please email hello@devpatternlabs.com directly.');
    } finally {
      setIsSending(false);
    }
  };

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

        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow"><span className="dot"></span>ENGINEERING &amp; LAUNCH SUPPORT</div>
          <h1 style={{ fontSize: 36, margin: '12px 0', color: '#0f172a' }}>Get in Touch with Dev Pattern Labs</h1>
          <p style={{ color: '#64748b' }}>Direct developer assistance for PostSprint AI 7-platform integration, OAuth verification, and multi-tenant workspaces.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {/* Direct Support Card */}
          <div style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 32 }}>
            <h3 style={{ fontSize: 20, marginBottom: 12, color: '#0f172a' }}>Direct Engineering Reachout</h3>
            <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              Have questions regarding Meta app verification, Google Cloud YouTube quota requests, LinkedIn OAuth scopes, or custom workspace setup?
            </p>

            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ background: '#eff6ff', padding: '16px 20px', borderRadius: 12, border: '1px solid #bfdbfe' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#1e40af' }}>PRIMARY SUPPORT EMAIL</div>
                <a href="mailto:hello@devpatternlabs.com" style={{ fontSize: 16, fontWeight: 800, color: '#1d4ed8', display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  <Mail size={16} /> hello@devpatternlabs.com
                </a>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>24-Hour Guaranteed Turnaround SLA</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>SUPPORTED 7 PLATFORMS</div>
                <div style={{ fontSize: 13, color: '#334155', marginTop: 4, fontWeight: 600 }}>
                  Instagram · Facebook · LinkedIn · YouTube · TikTok · Pinterest · X
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>PRODUCT ENDPOINT</div>
                <div style={{ fontSize: 13, color: '#334155', marginTop: 4, fontWeight: 600 }}>
                  PostSprint AI · postsprintai.devpatternlabs.com
                </div>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 32 }}>
            <h3 style={{ fontSize: 20, marginBottom: 12, color: '#0f172a' }}>Send Us a Message</h3>

            {submitted ? (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: 12, padding: 24, textAlign: 'center' }}>
                <CheckCircle2 size={36} color="#16a34a" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ color: '#166534', fontSize: 18, marginBottom: 8 }}>Inquiry Dispatched</h4>
                <p style={{ color: '#15803d', fontSize: 13, lineHeight: 1.6 }}>
                  Thank you! Our engineering team has logged your ticket and will reply to <strong>{form.email}</strong> within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
                {errorMsg && (
                  <div style={{ background: '#fee2e2', color: '#991b1b', padding: '8px 12px', borderRadius: 8, fontSize: 12 }}>
                    {errorMsg}
                  </div>
                )}
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Your Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Alex Morgan"
                    value={form.name} 
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="alex@company.com"
                    value={form.email} 
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Subject</label>
                  <select 
                    value={form.subject} 
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, background: '#fff' }}
                  >
                    <option value="7-Platform API Setup">7-Platform API Setup Assistance</option>
                    <option value="OAuth Consent Verification">OAuth Consent Verification</option>
                    <option value="Custom Subdomain Setup">Custom Subdomain / DNS Setup</option>
                    <option value="Agency Workspace Onboarding">Agency Workspace Onboarding</option>
                    <option value="Other">Other Technical Inquiry</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Message / Context</label>
                  <textarea 
                    rows={4} 
                    required 
                    placeholder="Describe your inquiry, website URL, or platform requirements..."
                    value={form.message} 
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, resize: 'none' }}
                  />
                </div>

                <button type="submit" disabled={isSending} className="btn btn-primary" style={{ justifyContent: 'center', marginTop: 4 }}>
                  <Send size={15} /> {isSending ? 'Sending Ticket...' : 'Send Engineering Ticket'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
