'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Share2, 
  MessageSquare, 
  BarChart3, 
  CheckCircle2, 
  Globe, 
  Video, 
  Layers, 
  ShieldCheck, 
  ExternalLink,
  Sliders,
  Check,
  ChevronRight,
  Flame,
  FileText
} from 'lucide-react';

export default function HomePage() {
  const [scanUrl, setScanUrl] = useState('https://devpatternlabs.com');
  const [brandSummary, setBrandSummary] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [strategyResult, setStrategyResult] = useState(null);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!scanUrl.trim()) return;
    setIsScanning(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'business_intelligence',
          url: scanUrl,
          brandSummary: brandSummary || 'Digital software engineering studio and AI social automation platform'
        })
      });
      const data = await res.json();
      if (data.success && data.businessProfile && data.plan) {
        setStrategyResult(data);
      }
    } catch (err) {
      console.error('Scan error:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const platformsList = [
    { name: 'Instagram', type: 'Professional', badge: 'Reels & Carousels', color: '#e1306c' },
    { name: 'Facebook', type: 'Pages', badge: 'Posts & Videos', color: '#1877f2' },
    { name: 'LinkedIn', type: 'Organization', badge: 'B2B Thought Leadership', color: '#0a66c2' },
    { name: 'YouTube', type: 'Channels', badge: 'Shorts & Long-form', color: '#ff0000' },
    { name: 'TikTok', type: 'Authorized', badge: 'Viral Video Loops', color: '#000000' },
    { name: 'Pinterest', type: 'Business', badge: 'Visual Idea Pins', color: '#bd081c' },
    { name: 'X', type: 'Authorized', badge: 'Threads & Media', color: '#0f1419' }
  ];

  const pillarCards = [
    { name: 'Educational', count: 8, color: '#10b981', desc: 'Step-by-step guides, workflow fixes, and actionable how-tos' },
    { name: 'Industry insights', count: 5, color: '#6366f1', desc: 'Market benchmarks, technical shifts, and algorithm analysis' },
    { name: 'Product and service awareness', count: 6, color: '#2563eb', desc: 'Feature walkthroughs, product benefits, and use cases' },
    { name: 'Trust and credibility', count: 4, color: '#f59e0b', desc: 'Client case studies, security standards, and social proof' },
    { name: 'Engagement', count: 4, color: '#ec4899', desc: 'Community polls, debates, quizzes, and ask-me-anything posts' },
    { name: 'Conversion', count: 3, color: '#ef4444', desc: 'High-intent offers, workspace invitations, and direct CTAs' }
  ];

  return (
    <div>
      {/* Site Header */}
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="DPL Social AI" style={{ width: 38, height: 38, objectFit: 'contain' }} />
            <span>dpl<span>social ai</span></span>
          </Link>

          <nav className="nav-links no-print">
            <a href="#features">Features</a>
            <a href="#planner">30-Day Strategy</a>
            <a href="#platforms">7 Platforms</a>
            <a href="#pricing">Pricing</a>
            <Link href="/blog">API Manual</Link>
            <Link href="/help">FAQ</Link>
            <Link href="/contact">Support</Link>
          </nav>

          <div className="nav-cta no-print">
            <Link href="/dashboard" className="btn btn-primary">
              Launch Studio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero wrap">
        <div className="eyebrow">
          <span className="dot"></span>
          PLAN. CREATE. SCHEDULE. GROW.
        </div>
        
        <h1>
          AI-Powered Social Media <span>Built for Modern Businesses.</span>
        </h1>
        
        <p>
          Understand your business directly from your website and authorized social accounts. 
          Generate a strategic 30-day content plan across 6 core pillars, create platform-specific 
          video scripts in AI Script Studio, and publish across 7 major networks from one dashboard.
        </p>

        <div className="hero-actions">
          <Link href="/dashboard" className="btn btn-primary btn-lg">
            Open Studio Dashboard <ArrowRight size={18} />
          </Link>
          <a href="#planner" className="btn btn-outline btn-lg">
            Generate 30-Day Strategy Free ↓
          </a>
        </div>

        <div className="floating-chips">
          <span className="badge badge-blue"><ShieldCheck size={14} /> Official APIs Only (Zero Password Sharing)</span>
          <span className="badge badge-purple"><Sparkles size={14} /> 6 Strategic Content Pillars</span>
          <span className="badge badge-green"><Video size={14} /> AI Script Studio with Scene Breakdowns</span>
          <span className="badge"><Globe size={14} /> 7 Supported Social Platforms</span>
        </div>

        {/* Live Interactive Business Intelligence & 30-Day Strategy Scanner */}
        <div className="scanner-card" id="planner" style={{ marginTop: 40 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <div className="eyebrow" style={{ fontSize: 10 }}>BUSINESS INTELLIGENCE &amp; 30-DAY STRATEGY</div>
              <h3 style={{ fontSize: 22, marginTop: 4 }}>Scan Your Website to Build Your 30-Day Social Strategy</h3>
            </div>
            <span className="badge badge-green">Free Live Preview</span>
          </div>

          <form onSubmit={handleScan} className="scanner-input-bar">
            <Globe size={20} color="#2563eb" />
            <input 
              type="url" 
              placeholder="Enter your website URL (e.g. https://devpatternlabs.com)"
              value={scanUrl}
              onChange={(e) => setScanUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" disabled={isScanning}>
              {isScanning ? (
                <>Analyzing Business...</>
              ) : (
                <>Generate 30-Day Plan <Sparkles size={16} /></>
              )}
            </button>
          </form>

          {/* Instant Strategy Result Preview */}
          {strategyResult && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
              {/* Extracted Business Profile Card */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
                    ✦ EXTRACTED BUSINESS PROFILE
                  </div>
                  <span className="badge badge-blue">{strategyResult.businessProfile.industry}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>BUSINESS NAME</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginTop: 2 }}>
                      {strategyResult.businessProfile.business_name}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>CORE VALUE PROPOSITION</div>
                    <div style={{ fontSize: 13, color: '#334155', marginTop: 2, lineHeight: 1.4 }}>
                      {strategyResult.businessProfile.core_value_proposition}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>BRAND TONE</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>
                      {strategyResult.businessProfile.brand_tone}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>TARGET AUDIENCE:</span>
                  {strategyResult.businessProfile.target_audience.map((aud, i) => (
                    <span key={i} className="badge" style={{ fontSize: 11 }}>{aud}</span>
                  ))}
                </div>
              </div>

              {/* 6 Content Pillars Allocation */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: 10 }}>
                  30-Day Concept Strategy Allocation (6 Pillars):
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 }}>
                  {pillarCards.map((p, idx) => (
                    <div key={idx} style={{ background: '#ffffff', border: `1px solid ${p.color}30`, borderRadius: 10, padding: '10px 12px', borderLeft: `4px solid ${p.color}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>{p.name}</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: p.color, marginTop: 2 }}>
                        {p.count} <span style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>concepts</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Concepts Preview */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 10 }}>
                  Preview of First 3 Strategic Concepts:
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {strategyResult.plan.concepts.slice(0, 3).map((item, idx) => (
                    <div key={idx} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ maxWidth: '75%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span className="badge" style={{ fontSize: 10, padding: '2px 8px', background: `${item.pillar_color}15`, color: item.pillar_color }}>
                            Day {item.day} · {item.pillar}
                          </span>
                          <strong style={{ fontSize: 14, color: '#0f172a' }}>{item.topic_title}</strong>
                        </div>
                        <div style={{ fontSize: 13, color: '#475569', fontStyle: 'italic' }}>
                          "{item.hook_direction}"
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#2563eb' }}>{item.recommended_formats?.[0]}</div>
                        <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{item.cta_direction}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: 20 }}>
                <Link href="/dashboard" className="btn btn-primary btn-lg">
                  View Full 30-Day Strategy &amp; AI Script Studio <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7 Platforms Section */}
      <section className="wrap" id="platforms" style={{ padding: '60px 0 40px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 36px' }}>
          <div className="eyebrow"><span className="dot"></span>OFFICIAL PLATFORM INTEGRATION FRAMEWORK</div>
          <h2 style={{ fontSize: 34, margin: '12px 0' }}>Manage 7 Major Social Platforms</h2>
          <p style={{ color: '#64748b' }}>
            Built strictly on official platform APIs with zero password sharing. Manage publishing separately for each platform as authorization is established.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {platformsList.map((p, idx) => (
            <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px 16px', textAlign: 'center', transition: 'all 0.2s ease' }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: p.color, margin: '0 auto 10px' }}></div>
              <h4 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 4px', color: '#0f172a' }}>{p.name}</h4>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>{p.type}</div>
              <span className="badge" style={{ fontSize: 11, background: '#f1f5f9', color: '#334155' }}>{p.badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Pillars Section */}
      <section className="wrap" id="features" style={{ padding: '60px 0' }}>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 40px' }}>
          <div className="eyebrow"><span className="dot"></span>THE COMPLETE DPL SOCIAL AI SUITE</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Engineered for Founders, Agencies &amp; Creators</h2>
          <p style={{ color: '#64748b' }}>
            A disciplined, concept-first SaaS architecture that turns business assets into strategic 30-day publishing schedules.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Globe size={26} /></div>
            <h3>1. Website Business Intelligence</h3>
            <p>
              Crawl your allowed website domain to extract real offerings, target personas, brand tone, and core differentiators without manual data entry.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Calendar size={26} /></div>
            <h3>2. 30-Day Content Concept Strategy</h3>
            <p>
              Generates 30 focused concepts distributed across 6 proven pillars: Educational, Industry insights, Awareness, Trust, Engagement, and Conversion.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Video size={26} /></div>
            <h3>3. AI Script Studio</h3>
            <p>
              Select any concept to build scene-by-scene video outlines, visual direction, voiceover scripts, formatted captions, and platform-specific tags.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Share2 size={26} /></div>
            <h3>4. Multi-Platform Publishing &amp; Scheduling</h3>
            <p>
              Schedule posts across Instagram, Facebook, LinkedIn, YouTube, TikTok, Pinterest, and X with platform-specific validation and zero duplicate posts.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck size={26} /></div>
            <h3>5. Human Approval Workflows</h3>
            <p>
              Publishing defaults to requiring approval. Multi-tenant roles (Owner, Admin, Manager, Approver, Editor) protect your brand reputation.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><BarChart3 size={26} /></div>
            <h3>6. Analytics, Inbox &amp; Shortlinks</h3>
            <p>
              Track reach and video views by content pillar, respond to incoming comments in one unified inbox, and track real revenue clicks via branded shortlinks.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="wrap" id="pricing" style={{ padding: '60px 0 80px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
          <div className="eyebrow"><span className="dot"></span>TRANSPARENT SAAS PLANS</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Predictable Pricing for Any Scale</h2>
          <p style={{ color: '#64748b' }}>
            All plans include official API publishing, website business intelligence, and the 30-day concept strategy planner.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Free Starter */}
          <div className="pricing-card">
            <div className="pricing-tier">FREE</div>
            <div className="pricing-price">$0 <span>/ month</span></div>
            <div className="pricing-desc">For testing and personal creator accounts.</div>
            <ul className="pricing-features">
              <li><Check size={16} /> 1 Workspace</li>
              <li><Check size={16} /> 3 Connected Accounts</li>
              <li><Check size={16} /> 30-Day Concept Strategy</li>
              <li><Check size={16} /> 5 AI Video Scripts / mo</li>
              <li><Check size={16} /> Standard Publishing</li>
            </ul>
            <Link href="/dashboard" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Start Free
            </Link>
          </div>

          {/* Creator / Starter */}
          <div className="pricing-card popular">
            <div className="badge-pill">MOST POPULAR</div>
            <div className="pricing-tier">STARTER</div>
            <div className="pricing-price">$19 <span>/ month</span></div>
            <div className="pricing-desc">For growing creators &amp; small business owners.</div>
            <ul className="pricing-features">
              <li><Check size={16} /> 2 Isolated Workspaces</li>
              <li><Check size={16} /> All 7 Supported Platforms</li>
              <li><Check size={16} /> Unlimited 30-Day Strategies</li>
              <li><Check size={16} /> Unlimited AI Script Studio</li>
              <li><Check size={16} /> Automated Post Scheduling</li>
              <li><Check size={16} /> Centralized Inbox</li>
            </ul>
            <Link href="/dashboard" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Get Started
            </Link>
          </div>

          {/* Professional */}
          <div className="pricing-card">
            <div className="pricing-tier">PROFESSIONAL</div>
            <div className="pricing-price">$49 <span>/ month</span></div>
            <div className="pricing-desc">For marketing teams &amp; independent consultants.</div>
            <ul className="pricing-features">
              <li><Check size={16} /> 5 Workspaces</li>
              <li><Check size={16} /> 15 Connected Social Accounts</li>
              <li><Check size={16} /> Role-Based Approval Workflows</li>
              <li><Check size={16} /> Pillar Analytics &amp; Video Insights</li>
              <li><Check size={16} /> Branded Shortlinks (/l/:code)</li>
              <li><Check size={16} /> Priority Email Support</li>
            </ul>
            <Link href="/dashboard" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Choose Professional
            </Link>
          </div>

          {/* Agency Scale */}
          <div className="pricing-card">
            <div className="pricing-tier">AGENCY</div>
            <div className="pricing-price">$99 <span>/ month</span></div>
            <div className="pricing-desc">For digital agencies managing multiple clients.</div>
            <ul className="pricing-features">
              <li><Check size={16} /> Unlimited Client Workspaces</li>
              <li><Check size={16} /> Unlimited Social Connections</li>
              <li><Check size={16} /> White-Label PDF Calendar Export</li>
              <li><Check size={16} /> Client Approval Portals</li>
              <li><Check size={16} /> Custom Domain Shortlinks</li>
              <li><Check size={16} /> Dedicated Developer SLA Support</li>
            </ul>
            <Link href="/dashboard" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Scale Your Agency
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-col">
            <div className="brand" style={{ marginBottom: 12 }}>
              <img src="/logo.png" alt="DPL Social AI" style={{ width: 32, height: 32 }} />
              <span>dpl<span>social ai</span></span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6 }}>
              An AI-powered, multi-tenant social media management SaaS developed under Dev Pattern Labs. Plan, script, schedule, and grow across 7 platforms.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#planner">30-Day Planner</a></li>
              <li><a href="#platforms">7 Platforms</a></li>
              <li><Link href="/dashboard">Script Studio</Link></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Documentation</h4>
            <ul className="footer-links">
              <li><Link href="/blog">API Setup Guide</Link></li>
              <li><Link href="/help">Help &amp; FAQ</Link></li>
              <li><Link href="/contact">Support Contact</Link></li>
              <li><a href="https://devpatternlabs.com" target="_blank" rel="noreferrer">Dev Pattern Labs</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Engineering Support</h4>
            <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 8 }}>
              Direct engineering reachout for API approval, OAuth verification &amp; subdomains:
            </p>
            <a href="mailto:hello@devpatternlabs.com" style={{ color: '#60a5fa', fontWeight: 700, fontSize: 14 }}>
              hello@devpatternlabs.com
            </a>
          </div>
        </div>

        <div className="wrap" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, marginTop: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#64748b' }}>
          <div>© {new Date().getFullYear()} Dev Pattern Labs. All rights reserved.</div>
          <div>DPL Social AI · Production SaaS v1.0</div>
        </div>
      </footer>
    </div>
  );
}
