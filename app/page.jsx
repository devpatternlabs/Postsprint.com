'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Search, 
  Share2, 
  MessageSquare, 
  BarChart3, 
  CheckCircle2, 
  Globe, 
  Video, 
  Layers, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

export default function HomePage() {
  const [scanUrl, setScanUrl] = useState('https://devpatternlabs.com');
  const [brandSummary, setBrandSummary] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!scanUrl.trim()) return;
    setIsScanning(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'brand_audit',
          url: scanUrl,
          brandSummary: brandSummary || 'Digital agency and full-stack software development studio'
        })
      });
      const data = await res.json();
      if (data.success && data.brandMatrix) {
        setScanResult(data);
      }
    } catch (err) {
      console.error('Scan error:', err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div>
      {/* Global Header */}
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="PostSprint" style={{ width: 38, height: 38, objectFit: 'contain' }} />
            <span>post<span>sprint</span></span>
          </Link>

          <nav className="nav-links no-print">
            <Link href="#features">Features</Link>
            <Link href="#audit">Brand Audit</Link>
            <Link href="#pricing">Pricing</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/help">Help &amp; FAQ</Link>
            <Link href="/contact">Support</Link>
          </nav>

          <div className="nav-cta no-print">
            <Link href="/dashboard" className="btn btn-primary">
              Studio Dashboard <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero wrap">
        <div className="eyebrow">
          <span className="dot"></span>
          AI SOCIAL MEDIA OPTIMIZATION &amp; 30-DAY SCRIPT STUDIO
        </div>
        
        <h1>
          Good ideas <span>deserve to grow.</span>
        </h1>
        
        <p>
          Stop guessing what to post. Scan your website or social profiles to audit brand voice, 
          optimize profiles, and generate 30 days of high-converting video script hooks in under 60 seconds.
        </p>

        <div className="hero-actions">
          <Link href="/dashboard" className="btn btn-primary btn-lg">
            Open Studio Dashboard <ArrowRight size={18} />
          </Link>
          <a href="#audit" className="btn btn-outline btn-lg">
            Try Live Brand Scan Free ↓
          </a>
        </div>

        <div className="floating-chips">
          <span className="badge badge-green"><CheckCircle2 size={14} /> 100% Free Platform APIs</span>
          <span className="badge badge-purple"><Sparkles size={14} /> Gemini 2.5 AI Powered</span>
          <span className="badge badge-orange"><Video size={14} /> Video Script Hooks &amp; Outlines</span>
          <span className="badge"><Globe size={14} /> Meta, Threads, YouTube &amp; WhatsApp</span>
        </div>

        {/* Live Interactive Scanner Widget */}
        <div className="scanner-card" id="audit">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <div className="eyebrow" style={{ fontSize: 10 }}>INSTANT WEBSITE &amp; BRAND AUDIT</div>
              <h3 style={{ fontSize: 20, marginTop: 4 }}>Scan Any Website into 30 Days of Social Content</h3>
            </div>
            <span className="badge badge-green">Free Live Tool</span>
          </div>

          <form onSubmit={handleScan} className="scanner-input-bar">
            <Globe size={20} color="#1465f4" />
            <input 
              type="url" 
              placeholder="Enter your website URL (e.g. https://devpatternlabs.com)"
              value={scanUrl}
              onChange={(e) => setScanUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" disabled={isScanning}>
              {isScanning ? (
                <>Scanning Brand...</>
              ) : (
                <>Generate Script Ideas <Sparkles size={16} /></>
              )}
            </button>
          </form>

          {/* Instant Audit Result Preview */}
          {scanResult && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 20 }}>
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>BRAND READABILITY</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981', marginTop: 4 }}>
                    {scanResult.brandMatrix.readabilityScore} / 100
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                    {scanResult.brandMatrix.readabilityLevel}
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>SMO PROFILE HEALTH</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#1465f4', marginTop: 4 }}>
                    {scanResult.brandMatrix.smoProfileScore} / 100
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                    Keyword &amp; CTA Optimized
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>BRAND TONE</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#101c34', marginTop: 8 }}>
                    {scanResult.brandMatrix.toneOfVoice}
                  </div>
                </div>
              </div>

              {/* Bio Recommendation */}
              <div style={{ background: '#eff6ff', padding: 16, borderRadius: 12, border: '1px solid #bfdbfe', marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#1e40af', marginBottom: 6 }}>
                  ✦ AI OPTIMIZED BIO RECOMMENDATION:
                </div>
                <div style={{ fontSize: 13, whiteSpace: 'pre-line', color: '#1e3a8a', fontFamily: 'monospace' }}>
                  {scanResult.brandMatrix.bioRecommendation}
                </div>
              </div>

              {/* 3-Day Sample Script Hooks */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 12 }}>
                  First 3 Days of Video Script Hooks:
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {scanResult.calendar.slice(0, 3).map((item, idx) => (
                    <div key={idx} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span className="badge" style={{ fontSize: 10, padding: '2px 8px', marginRight: 10 }}>
                          Day {item.day} · {item.pillar}
                        </span>
                        <strong style={{ fontSize: 13, color: '#0f172a' }}>"{item.hook}"</strong>
                      </div>
                      <span style={{ fontSize: 11, color: '#64748b' }}>{item.cta}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: 18 }}>
                <Link href="/dashboard" className="btn btn-primary">
                  View Full 30-Day Script Calendar in Dashboard <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feature Pillars Section */}
      <section className="wrap" id="features" style={{ padding: '60px 0' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
          <div className="eyebrow"><span className="dot"></span>THE COMPLETE POSTSPRINT STUDIO</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Everything You Need to Run Client Social Media</h2>
          <p style={{ color: '#64748b' }}>
            Built for digital agencies, creators, and modern marketing teams who demand predictable publishing with zero platform fee markups.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Globe size={26} /></div>
            <h3>1. Website &amp; Readability Scanner</h3>
            <p>
              Instantly crawl your website DOM to extract value propositions, target audience personas, readability grades, and core brand voice parameters.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Sparkles size={26} /></div>
            <h3>2. Social Profile Optimization (SMO)</h3>
            <p>
              Get concrete profile health scores (0–100), AI bio rewrites, search-intent keyword tags, and link-in-bio strategy recommendations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Video size={26} /></div>
            <h3>3. 30-Day Video Script Hooks</h3>
            <p>
              No bloated paragraphs. Get day-by-day video opening hooks, 3 speaking bullet points, visual b-roll direction, and high-converting CTAs.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Share2 size={26} /></div>
            <h3>4. Direct Official API Publishing</h3>
            <p>
              Publish directly to Meta (Facebook Pages/Groups &amp; Instagram Professional), Threads, YouTube Shorts, and WhatsApp with zero notification friction.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><MessageSquare size={26} /></div>
            <h3>5. Centralized Multi-Platform Inbox</h3>
            <p>
              Moderate and reply to incoming comments and direct messages across all your connected social platforms in one unified response screen.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><BarChart3 size={26} /></div>
            <h3>6. Branded Shortlinks &amp; Real Analytics</h3>
            <p>
              Create custom shortlinks (<code>/l/:code</code>) to track real conversion clicks, impressions, and video reach with dynamic charts and printable PDF exports.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="wrap" id="pricing" style={{ padding: '60px 0' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
          <div className="eyebrow"><span className="dot"></span>TRANSPARENT PRICING</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Simple Plans for Predictable Momentum</h2>
          <p style={{ color: '#64748b' }}>
            Official platform APIs cost $0.00/month. Pick the tier that matches your creative workflow or agency growth.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Free Lead Magnet */}
          <div className="pricing-card">
            <span className="badge">Free Lead Magnet</span>
            <div className="price-number">$0 <span>/ forever</span></div>
            <p style={{ color: '#64748b', fontSize: 13 }}>For inbound prospects testing their website social readiness.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} /> 1 Website Brand &amp; SMO Audit</li>
              <li><CheckCircle2 size={16} /> 7-Day Script Idea Sample</li>
              <li><CheckCircle2 size={16} /> Bio &amp; Readability Score</li>
              <li><CheckCircle2 size={16} /> Community Support</li>
            </ul>
            <Link href="/dashboard" className="btn btn-outline" style={{ width: '100%' }}>
              Run Free Audit
            </Link>
          </div>

          {/* Starter */}
          <div className="pricing-card">
            <span className="badge badge-purple">Creator Starter</span>
            <div className="price-number">$19 <span>/ month</span></div>
            <p style={{ color: '#64748b', fontSize: 13 }}>For solo creators, consultants, and independent founders.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} /> 3 Connected Social Accounts</li>
              <li><CheckCircle2 size={16} /> Full 30-Day Script Idea Calendar</li>
              <li><CheckCircle2 size={16} /> Monthly Brand Audit Refresh</li>
              <li><CheckCircle2 size={16} /> Branded Shortlinks Tracker</li>
              <li><CheckCircle2 size={16} /> Standard API Publishing</li>
            </ul>
            <Link href="/dashboard" className="btn btn-primary" style={{ width: '100%' }}>
              Get Started
            </Link>
          </div>

          {/* Growth */}
          <div className="pricing-card featured">
            <div className="badge-featured">Most Popular</div>
            <span className="badge badge-green">Growth Studio</span>
            <div className="price-number">$39 <span>/ month</span></div>
            <p style={{ color: '#64748b', fontSize: 13 }}>For growing digital brands and small social media teams.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} /> 10 Connected Social Accounts</li>
              <li><CheckCircle2 size={16} /> Unlimited Brand &amp; Website Audits</li>
              <li><CheckCircle2 size={16} /> Weekly 30-Day Script Refresh</li>
              <li><CheckCircle2 size={16} /> Centralized Comment &amp; DM Inbox</li>
              <li><CheckCircle2 size={16} /> Real-Time Click &amp; Reach Analytics</li>
              <li><CheckCircle2 size={16} /> Priority Email Support (24h SLA)</li>
            </ul>
            <Link href="/dashboard" className="btn btn-primary" style={{ width: '100%' }}>
              Start Free Trial
            </Link>
          </div>

          {/* Agency */}
          <div className="pricing-card">
            <span className="badge badge-orange">Agency Partner</span>
            <div className="price-number">$89 <span>/ month</span></div>
            <p style={{ color: '#64748b', fontSize: 13 }}>For DevPatternLabs partners managing multiple client retainers.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} /> 50 Connected Social Accounts</li>
              <li><CheckCircle2 size={16} /> Multi-Client Workspace Management</li>
              <li><CheckCircle2 size={16} /> White-Label Printable PDF Client Audits</li>
              <li><CheckCircle2 size={16} /> Custom Domain Shortlinks</li>
              <li><CheckCircle2 size={16} /> Dedicated Developer SLA Support</li>
            </ul>
            <Link href="/dashboard" className="btn btn-outline" style={{ width: '100%' }}>
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ color: '#fff', marginBottom: 14 }}>
                <img src="/logo.png" alt="PostSprint" style={{ width: 32, height: 32 }} />
                <span>post<span>sprint</span></span>
              </div>
              <p style={{ maxWidth: 320, lineHeight: 1.8 }}>
                AI Social Media Optimization &amp; 30-Day Script Calendar Studio. Directly connected to official Meta, Threads, YouTube, and WhatsApp developer APIs.
              </p>
              <div style={{ marginTop: 16, color: '#38bdf8', fontWeight: 700, fontSize: 12 }}>
                Official Partner of DevPatternLabs
              </div>
            </div>

            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><Link href="#features">Features</Link></li>
                <li><Link href="#audit">Brand Audit</Link></li>
                <li><Link href="#pricing">Pricing Plans</Link></li>
                <li><Link href="/dashboard">Studio Dashboard</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><Link href="/blog">PostSprint Journal</Link></li>
                <li><Link href="/help">Help Center &amp; FAQ</Link></li>
                <li><Link href="/contact">Contact Support</Link></li>
                <li><a href="mailto:hello@devpatternlabs.com">Support (hello@devpatternlabs.com)</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Trust &amp; Legal</h4>
              <ul>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><a href="mailto:hello@devpatternlabs.com">Data Inquiries</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 PostSprint Social Studio. All rights reserved.</p>
            <div style={{ display: 'flex', gap: 20 }}>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <a href="mailto:hello@devpatternlabs.com">hello@devpatternlabs.com</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
