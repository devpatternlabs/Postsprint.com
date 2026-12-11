'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, ChevronUp, Mail } from 'lucide-react';

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What is PostSprint AI by Dev Pattern Labs?",
      a: "PostSprint AI is an AI-powered social media management SaaS. It understands your business directly from your allowed website DOM and authorized social accounts, generates a plan-based 30-day content calendar across 6 core pillars, creates platform-specific scripts in AI Script Studio, and manages publishing across 7 major social platforms from one unified dashboard."
    },
    {
      q: "Which 7 social platforms are supported?",
      a: "PostSprint AI supports: 1) Instagram (Professional accounts - Posts, carousels, Reels, insights); 2) Facebook (Pages - Text, images, videos, insights); 3) LinkedIn (Organization Company Pages - Posts, images, videos, analytics); 4) YouTube (Channels - Video uploads, Shorts, metadata, analytics); 5) TikTok (Authorized accounts - Photo/video publishing, insights); 6) Pinterest (Business accounts - Boards, Pins, analytics); 7) X (Authorized accounts - Text, threads, media, analytics)."
    },
    {
      q: "How does Plan-Based Calendar Generation work?",
      a: "PostSprint AI matches your monthly calendar velocity to your active subscription tier. The Free plan creates 10 strategic concepts evenly spaced across the month; Starter ($19/mo) unlocks the full 30-day daily content calendar; Professional ($49/mo) unlocks 150 monthly concepts across 3 workspaces; and Agency ($99/mo) unlocks 500 monthly concepts across 10 client workspaces with white-label PDF export."
    },
    {
      q: "Why does the planner generate concepts first instead of finished posts?",
      a: "PostSprint AI follows the 'AI concepts first, full content second' principle. The monthly calendar generates strategic concepts balanced across 6 pillars: Educational (8), Industry insights (5), Product awareness (6), Trust & credibility (4), Engagement (4), and Conversion (3). Full scene-by-scene scripts and captions are generated in AI Script Studio when you pick a concept."
    },
    {
      q: "How does the AI Script Studio work?",
      a: "When you select any concept from your Monthly Calendar or Concept Cards, AI Script Studio builds a complete production outline tailored to the target platform and format (Reel/Shorts, Carousel, Long Video, or Post/Thread), including the opening 3-second hook, scene timing, visual direction, voiceover text, formatted caption, and hashtags."
    },
    {
      q: "How do Human Approval Workflows protect our brand?",
      a: "Publishing defaults to requiring approval. In teams and agencies, posts enter a 'Pending Approval' state until an Approver, Admin, or Owner signs off—preventing accidental publishes."
    },
    {
      q: "Do I have to share my social media account passwords?",
      a: "Never. PostSprint AI uses official OAuth 2.0 PKCE authentication exclusively. You authorize access through each platform's official consent screen, and tokens are stored securely without collecting social passwords."
    },
    {
      q: "How do branded shortlinks (/l/:code) work?",
      a: "PostSprint AI generates high-speed 302 redirect links on postsprintai.devpatternlabs.com/l/:code. Each visit logs timestamp, referrer, device, and platform click count before forwarding visitors to your target URL."
    },
    {
      q: "How do I reach out for direct engineering assistance?",
      a: "For developer console setups, OAuth consent verification, or subdomain DNS assistance, contact Dev Pattern Labs engineering at hello@devpatternlabs.com. We respond within 24 hours."
    }
  ];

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

        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="eyebrow"><span className="dot"></span>KNOWLEDGE BASE &amp; FREQUENTLY ASKED QUESTIONS</div>
          <h1 style={{ fontSize: 36, margin: '12px 0', color: '#0f172a' }}>Frequently Asked Questions</h1>
          <p style={{ color: '#64748b' }}>Everything you need to know about PostSprint AI, plan-based calendar generation, and 7-platform integration.</p>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', overflow: 'hidden' }}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                style={{ 
                  width: '100%', 
                  textAlign: 'left', 
                  padding: '20px 24px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer' 
                }}
              >
                <span style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{faq.q}</span>
                {openIndex === idx ? <ChevronUp size={18} color="#2563eb" /> : <ChevronDown size={18} color="#94a3b8" />}
              </button>

              {openIndex === idx && (
                <div style={{ padding: '0 24px 20px', fontSize: 14, color: '#475569', lineHeight: 1.7, borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Support Card */}
        <div style={{ marginTop: 40, background: '#eff6ff', borderRadius: 18, border: '1px solid #bfdbfe', padding: 32, textAlign: 'center' }}>
          <h3 style={{ fontSize: 20, color: '#1e40af', margin: '0 0 8px' }}>Still Have Questions?</h3>
          <p style={{ color: '#1e3a8a', fontSize: 14, margin: '0 0 20px' }}>
            Our Dev Pattern Labs engineering team is ready to guide your team through official API setup, workspace onboarding, and approval workflows.
          </p>
          <a href="mailto:hello@devpatternlabs.com" className="btn btn-primary">
            <Mail size={16} /> Contact hello@devpatternlabs.com
          </a>
        </div>
      </main>
    </div>
  );
}
