'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, ShieldCheck, CheckCircle2, Send } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'API Setup Assistance', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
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

      <main className="wrap" style={{ maxWidth: 840, padding: '48px 0 80px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1465f4', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow"><span className="dot"></span>ENGINEERING &amp; LAUNCH SUPPORT</div>
          <h1 style={{ fontSize: 36, margin: '12px 0' }}>Get in Touch with DevPatternLabs</h1>
          <p style={{ color: '#64748b' }}>We provide direct developer assistance for Meta, Google Cloud, Threads, and WhatsApp setup.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          {/* Direct Support Card */}
          <div style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 32 }}>
            <h3 style={{ fontSize: 20, marginBottom: 12 }}>Direct Engineering Reachout</h3>
            <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              Have questions regarding Meta app verification, YouTube Data API quota requests, or custom subdomain CNAME configuration?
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
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>ADMINISTRATIVE OWNER</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
                  <code>devpatternlabs@gmail.com</code>
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Root Database Administrator Identity</div>
              </div>
            </div>
          </div>

          {/* Quick Message Box */}
          <div style={{ background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 32 }}>
            <h3 style={{ fontSize: 20, marginBottom: 12 }}>Send a Support Inquiry</h3>
            {submitted ? (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', padding: 20, borderRadius: 12 }}>
                <CheckCircle2 size={24} color="#10b981" style={{ marginBottom: 8 }} />
                <h4 style={{ fontSize: 16 }}>Inquiry Logged</h4>
                <p style={{ fontSize: 13, marginTop: 4 }}>
                  Our team has received your message. You can also reach out directly to <strong>hello@devpatternlabs.com</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 4 }}>Your Name</label>
                  <input 
                    type="text" 
                    value={form.name}
                    onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Jane Doe"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 4 }}>Your Email</label>
                  <input 
                    type="email" 
                    value={form.email}
                    onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="name@example.com"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 4 }}>Message</label>
                  <textarea 
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Describe your social API or subdomain connection question..."
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Inquiry <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
