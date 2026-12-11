'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Share2, 
  BarChart3, 
  Globe, 
  Video, 
  ShieldCheck, 
  Check,
  Layers,
  CheckCircle2
} from 'lucide-react';

export default function HomePage() {
  const [scanUrl, setScanUrl] = useState('https://devpatternlabs.com');
  const [selectedPlan, setSelectedPlan] = useState('starter');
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
          subscriptionPlan: selectedPlan,
          brandSummary: 'Full-stack software engineering and multi-platform AI social automation studio'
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
    { name: 'TikTok', type: 'Authorized', badge: 'Video Publishing', color: '#000000' },
    { name: 'Pinterest', type: 'Business', badge: 'Boards & Pins', color: '#bd081c' },
    { name: 'X', type: 'Authorized', badge: 'Threads & Media', color: '#0f1419' }
  ];

  const pillarCards = [
    { name: 'Educational', count: 8, color: '#10b981', desc: 'Step-by-step guides, workflow fixes, and actionable how-tos' },
    { name: 'Industry insights', count: 5, color: '#6366f1', desc: 'Market benchmarks, technical shifts, and algorithm analysis' },
    { name: 'Product and service awareness', count: 6, color: '#2563eb', desc: 'Feature walkthroughs, product benefits, and use cases' },
    { name: 'Trust and credibility', count: 4, color: '#f59e0b', desc: 'Client case studies, security standards, and social proof' },
    { name: 'Engagement', count: 4, color: '#ec4899', desc: 'Community polls, debates, quizzes, and Q&A prompts' },
    { name: 'Conversion', count: 3, color: '#ef4444', desc: 'High-intent offers, workspace invitations, and direct CTAs' }
  ];

  return (
    <div>
      {/* Site Header */}
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="PostSprint AI" style={{ width: 38, height: 38, objectFit: 'contain' }} />
            <span>post<span>sprint ai</span></span>
          </Link>

          <nav className="nav-links no-print">
            <a href="#features">Features</a>
            <a href="#planner">Plan Calendar</a>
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
          POSTSPRINT AI BY DEV PATTERN LABS · PLAN. CREATE. SCHEDULE. GROW.
        </div>
        
        <h1>
          Turn Your Business Website into a <span>30-Day Social Engine.</span>
        </h1>
        
        <p>
          PostSprint AI understands your business from your website and authorized social accounts, 
          generates a plan-based 30-day content calendar across 6 core pillars, writes scene-by-scene 
          scripts in AI Script Studio, and manages publishing across 7 platforms from one dashboard.
        </p>

        <div className="hero-actions">
          <Link href="/dashboard" className="btn btn-primary btn-lg">
            Open PostSprint AI Studio <ArrowRight size={18} />
          </Link>
          <a href="#planner" className="btn btn-outline btn-lg">
            Generate Plan Calendar Free ↓
          </a>
        </div>

        <div className="floating-chips">
          <span className="badge badge-blue"><ShieldCheck size={14} /> Official APIs Only (Zero Password Sharing)</span>
          <span className="badge badge-purple"><Layers size={14} /> Plan-Based 30-Day Content Calendar</span>
          <span className="badge badge-green"><Video size={14} /> AI Script Studio with Scene Breakdowns</span>
          <span className="badge"><Globe size={14} /> 7 Supported Social Platforms</span>
        </div>

        {/* Live Interactive Business Intelligence & Plan-Based Calendar Generator */}
        <div className="scanner-card" id="planner" style={{ marginTop: 40, textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div className="eyebrow" style={{ fontSize: 10 }}>BUSINESS INTELLIGENCE &amp; PLAN-BASED CALENDAR</div>
              <h3 style={{ fontSize: 22, marginTop: 4 }}>Scan Your Website to Preview Your Content Calendar</h3>
            </div>
            <span className="badge badge-green">Live Interactive Tool</span>
          </div>

          <form onSubmit={handleScan} className="scanner-input-bar" style={{ flexWrap: 'wrap' }}>
            <Globe size={20} color="#2563eb" />
            <input 
              type="url" 
              placeholder="Enter your website URL (e.g. https://devpatternlabs.com)"
              value={scanUrl}
              onChange={(e) => setScanUrl(e.target.value)}
              required
              style={{ flex: 1, minWidth: 220 }}
            />
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13, fontWeight: 700, background: '#f8fafc', color: '#173b70' }}
              aria-label="Select subscription plan tier"
            >
              <option value="free">Free Plan (10 Ideas/mo)</option>
              <option value="starter">Starter Plan (30 Ideas/mo)</option>
              <option value="professional">Professional Plan (150 Ideas/mo)</option>
              <option value="agency">Agency Plan (500 Ideas/mo)</option>
            </select>
            <button type="submit" className="btn btn-primary" disabled={isScanning}>
              {isScanning ? (
                <>Generating Calendar...</>
              ) : (
                <>Generate Plan Calendar <Sparkles size={16} /></>
              )}
            </button>
          </form>

          {/* Instant Strategy Result Preview */}
          {strategyResult && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
              {/* Extracted Business Profile Card */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
                    ✦ EXTRACTED BUSINESS PROFILE {strategyResult.businessProfile.crawled_live ? '· LIVE WEBSITE METADATA' : ''}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className="badge badge-blue">{strategyResult.businessProfile.industry}</span>
                    <span className="badge badge-purple">{strategyResult.plan.subscriptionPlan?.name} Tier ({strategyResult.plan.concepts?.length} concepts)</span>
                  </div>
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
              </div>

              {/* 6 Content Pillars Allocation */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: 10 }}>
                  {strategyResult.plan.month} {strategyResult.plan.year} Concept Distribution ({strategyResult.plan.subscriptionPlan?.name} Plan):
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: 10 }}>
                  {(strategyResult.plan.pillars || pillarCards).map((p, idx) => (
                    <div key={idx} style={{ background: '#ffffff', border: `1px solid ${p.color}30`, borderRadius: 10, padding: '10px 12px', borderLeft: `4px solid ${p.color}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>{p.name}</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: p.color, marginTop: 2 }}>
                        {p.count} <span style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>ideas</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Concepts Preview */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 10 }}>
                  Sample Scheduled Calendar Concepts:
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {strategyResult.plan.concepts.slice(0, 3).map((item, idx) => (
                    <div key={idx} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <div style={{ maxWidth: '72%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                          <span className="badge" style={{ fontSize: 10, padding: '2px 8px', background: `${item.pillar_color}15`, color: item.pillar_color }}>
                            {item.scheduled_date || `Day ${item.day}`} · {item.pillar}
                          </span>
                          <strong style={{ fontSize: 14, color: '#0f172a' }}>{item.topic_title}</strong>
                        </div>
                        <div style={{ fontSize: 13, color: '#475569', fontStyle: 'italic' }}>
                          "{item.hook_direction}"
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#2563eb' }}>{item.recommended_formats?.[0]}</div>
                        <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{item.target_platforms?.join(', ')}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: 20 }}>
                <Link href={`/dashboard?plan=${selectedPlan}`} className="btn btn-primary btn-lg">
                  Open Full {strategyResult.plan.subscriptionPlan?.name} Calendar in Dashboard <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How It Works (4-Stage Workflow) */}
      <section className="wrap" style={{ padding: '40px 0' }}>
        <div style={{ background: '#173b70', color: '#ffffff', borderRadius: 24, padding: '44px 36px' }}>
          <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 32px' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, color: '#93c5fd', textTransform: 'uppercase' }}>
              END-TO-END WORKFLOW
            </div>
            <h2 style={{ fontSize: 32, margin: '10px 0', color: '#ffffff' }}>How PostSprint AI Works</h2>
            <p style={{ color: '#cbd5e1', fontSize: 14 }}>
              Concepts first, production scripts second, human-approved publishing third.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', marginBottom: 6 }}>STEP 01</div>
              <h4 style={{ fontSize: 17, color: '#ffffff', marginBottom: 6 }}>Scan Business Website</h4>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.5 }}>
                Extract products, services, target audience personas, and brand tone directly from your domain.
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', marginBottom: 6 }}>STEP 02</div>
              <h4 style={{ fontSize: 17, color: '#ffffff', marginBottom: 6 }}>Plan-Based Calendar</h4>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.5 }}>
                Generate 10 to 30+ monthly calendar concepts balanced across 6 strategic content pillars.
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', marginBottom: 6 }}>STEP 03</div>
              <h4 style={{ fontSize: 17, color: '#ffffff', marginBottom: 6 }}>AI Script Studio</h4>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.5 }}>
                Turn any selected concept into a scene-by-scene video script, hook, visual direction, and caption.
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', marginBottom: 6 }}>STEP 04</div>
              <h4 style={{ fontSize: 17, color: '#ffffff', marginBottom: 6 }}>Approve &amp; Publish</h4>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.5 }}>
                Connect 7 platforms via official OAuth 2.0, approve drafts, schedule dates, and track shortlinks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Platforms Section */}
      <section className="wrap" id="platforms" style={{ padding: '60px 0 40px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 36px' }}>
          <div className="eyebrow"><span className="dot"></span>OFFICIAL PLATFORM INTEGRATION FRAMEWORK</div>
          <h2 style={{ fontSize: 34, margin: '12px 0' }}>Connect 7 Major Social Platforms</h2>
          <p style={{ color: '#64748b' }}>
            Built strictly on official OAuth 2.0 APIs with zero password sharing. Manage connections independently across every workspace.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {platformsList.map((p, idx) => (
            <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px 16px', textAlign: 'center' }}>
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
          <div className="eyebrow"><span className="dot"></span>THE COMPLETE POSTSPRINT AI SUITE</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Engineered for Founders, Agencies &amp; Creators</h2>
          <p style={{ color: '#64748b' }}>
            A disciplined, concept-first SaaS architecture that turns business assets into strategic monthly publishing schedules.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Globe size={26} /></div>
            <h3>1. Website Business Intelligence</h3>
            <p>
              Crawl your allowed website domain to extract offerings, target personas, brand tone, and core differentiators without manual entry.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Calendar size={26} /></div>
            <h3>2. Plan-Based Calendar Generation</h3>
            <p>
              Automatically maps concepts onto your target month based on your plan tier across 6 pillars: Educational, Industry insights, Awareness, Trust, Engagement, and Conversion.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Video size={26} /></div>
            <h3>3. AI Script Studio</h3>
            <p>
              Select any concept to build scene-by-scene video outlines, visual direction, voiceover scripts, formatted captions, and platform tags.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Share2 size={26} /></div>
            <h3>4. 7-Platform OAuth Architecture</h3>
            <p>
              Connect Instagram Professional, Facebook Pages, LinkedIn Organizations, YouTube Channels, TikTok, Pinterest Business, and X via OAuth 2.0 PKCE.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck size={26} /></div>
            <h3>5. Human Approval Workflows</h3>
            <p>
              Publishing defaults to requiring approval so Owners, Managers, or Clients sign off before scheduled posts go live.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><BarChart3 size={26} /></div>
            <h3>6. Analytics, Inbox &amp; Shortlinks</h3>
            <p>
              Track reach and video views by content pillar, reply to incoming comments in one unified inbox, and track real clicks via <code>/l/:code</code> shortlinks.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section (Matches PRD Section 12 & Dashboard Plan Generator) */}
      <section className="wrap" id="pricing" style={{ padding: '60px 0 80px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
          <div className="eyebrow"><span className="dot"></span>TRANSPARENT SAAS PLANS</div>
          <h2 style={{ fontSize: 36, margin: '12px 0' }}>Plan-Based Calendar Quotas</h2>
          <p style={{ color: '#64748b' }}>
            Choose the monthly content velocity that fits your business or agency. Every tier generates concepts balanced across all 6 content pillars.
          </p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-tier">FREE</div>
            <div className="pricing-price">$0 <span>/ month</span></div>
            <div className="pricing-desc">For testing and solo creators starting out.</div>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#2563eb" /> 1 Workspace · 1 Social Account</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 10 AI Concepts / month Calendar</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 5 AI Script Generations / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 5 Scheduled Posts / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 7-Day Analytics History</li>
            </ul>
            <Link href="/dashboard?plan=free" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Try Free Plan Calendar
            </Link>
          </div>

          <div className="pricing-card popular">
            <div className="badge-pill">MOST POPULAR</div>
            <div className="pricing-tier">STARTER</div>
            <div className="pricing-price">$19 <span>/ month</span></div>
            <div className="pricing-desc">Full 30-day calendar for growing businesses.</div>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#2563eb" /> 1 Workspace · 3 Social Accounts</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 30 AI Concepts / month (Daily)</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 20 AI Script Generations / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 30 Scheduled Posts / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 30-Day Analytics &amp; Inbox</li>
            </ul>
            <Link href="/dashboard?plan=starter" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Launch Starter Calendar
            </Link>
          </div>

          <div className="pricing-card">
            <div className="pricing-tier">PROFESSIONAL</div>
            <div className="pricing-price">$49 <span>/ month</span></div>
            <div className="pricing-desc">For marketing teams &amp; multi-brand growth.</div>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#2563eb" /> 3 Workspaces · 10 Social Accounts</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 150 AI Concepts / month</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 100 AI Script Generations / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 150 Scheduled Posts · 3 Team Seats</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 90-Day Analytics &amp; Shortlinks</li>
            </ul>
            <Link href="/dashboard?plan=professional" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Choose Professional
            </Link>
          </div>

          <div className="pricing-card">
            <div className="pricing-tier">AGENCY</div>
            <div className="pricing-price">$99 <span>/ month</span></div>
            <div className="pricing-desc">For agencies managing multiple client brands.</div>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#2563eb" /> 10 Workspaces · 30 Social Accounts</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 500 AI Concepts / month</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 300 AI Script Generations / mo</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 500 Scheduled Posts · 10 Team Seats</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> 180-Day Analytics &amp; PDF Export</li>
            </ul>
            <Link href="/dashboard?plan=agency" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Scale Your Agency
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="brand" style={{ marginBottom: 12 }}>
                <img src="/logo.png" alt="PostSprint AI" style={{ width: 32, height: 32 }} />
                <span style={{ color: '#ffffff' }}>post<span>sprint ai</span></span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6 }}>
                PostSprint AI by Dev Pattern Labs. Plan, script, approve, schedule, and grow across 7 official social media platforms.
              </p>
            </div>

            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#planner">Plan-Based Calendar</a></li>
                <li><a href="#platforms">7 Platforms</a></li>
                <li><Link href="/dashboard">Script Studio</Link></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Resources &amp; Legal</h4>
              <ul>
                <li><Link href="/blog">7-Platform API Guide</Link></li>
                <li><Link href="/help">Help &amp; FAQ</Link></li>
                <li><Link href="/contact">Engineering Support</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Engineering Support</h4>
              <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 8 }}>
                Direct reachout for API setup, OAuth verification &amp; subdomain config:
              </p>
              <a href="mailto:hello@devpatternlabs.com" style={{ color: '#60a5fa', fontWeight: 700, fontSize: 14 }}>
                hello@devpatternlabs.com
              </a>
              <div style={{ marginTop: 10, fontSize: 12, color: '#64748b' }}>
                Live Endpoint: postsprintai.devpatternlabs.com
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} Dev Pattern Labs. All rights reserved.</div>
            <div>PostSprint AI · Production SaaS v2.0</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
