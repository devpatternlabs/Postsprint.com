'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, ChevronUp, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What is DPL Social AI by Dev Pattern Labs?",
      a: "DPL Social AI is an AI-powered, multi-tenant social media management SaaS. It understands your business directly from your allowed website DOM and authorized social accounts, generates a strategic 30-day content plan across 6 core pillars, creates platform-specific scripts in AI Script Studio, and manages publishing across 7 major social platforms from one unified dashboard."
    },
    {
      q: "Which 7 social platforms are supported?",
      a: "DPL Social AI supports: 1) Instagram (Professional accounts - Posts, carousels, Reels, insights); 2) Facebook (Pages - Text, images, videos, insights); 3) LinkedIn (Organization Company Pages - Posts, images, videos, analytics); 4) YouTube (Channels - Video uploads, Shorts, metadata, analytics); 5) TikTok (Authorized accounts - Photo/video publishing, insights); 6) Pinterest (Business accounts - Boards, Pins, analytics); 7) X (Authorized accounts - Text, threads, media, analytics). Personal profiles and unsupported account types are not represented as publishable connections."
    },
    {
      q: "Why does the 30-day planner generate concepts instead of finished posts?",
      a: "Per PRD Section 1.3 and 5.4, DPL Social AI follows the 'AI concepts first, full content second' principle. The 30-day planner generates strategic concepts distributed across 6 pillars: Educational (8), Industry insights (5), Product awareness (6), Trust & credibility (4), Engagement (4), and Conversion (3). Full production scripts with scene-by-scene visual direction and voiceover text are generated in the AI Script Studio only when an idea is selected."
    },
    {
      q: "How does the AI Script Studio work?",
      a: "When you select any concept, the Script Studio builds a complete production outline tailored to the selected format (Reel/Shorts, Carousel, Long-form Video, or Post/Thread). For videos, it breaks down the first 3-second hook, scene-by-scene timing, visual direction, voiceover script, and on-screen text, along with platform-optimized captions and hashtags."
    },
    {
      q: "How do Human Approval Workflows protect our brand?",
      a: "Publishing defaults to requiring approval. In multi-tenant teams, editors or managers can create and schedule posts, but posts enter a 'Pending Approval' state until an Approver, Admin, or Owner reviews and signs off. This prevents accidental publishes and maintains quality control."
    },
    {
      q: "Do I have to share my social media account passwords?",
      a: "Never. DPL Social AI relies exclusively on official OAuth 2.0 PKCE authentication. You authorize the application through the official platform login screen, and we store securely encrypted access tokens. We will never ask for or store your social media passwords."
    },
    {
      q: "Are there platform fees for connecting social media APIs?",
      a: "Meta Graph API (Facebook & Instagram), LinkedIn Community Management API, and Google YouTube Data API v3 are 100% free ($0.00/month). Google Cloud includes 10,000 quota units/day (~6 video uploads/day) free. TikTok and Pinterest APIs are free for verified developer apps."
    },
    {
      q: "How do branded shortlinks (/l/:code) work?",
      a: "DPL Social AI generates high-speed 302 redirect links directly on your subdomain. Each click logs timestamp, referrer, device, and platform, giving your business real buyer intent attribution without relying on 3rd-party link shorteners."
    },
    {
      q: "How do I reach out for direct engineering assistance?",
      a: "For developer console setups, OAuth consent verification, or subdomain DNS assistance, contact our core engineering team directly at hello@devpatternlabs.com. We guarantee a 24-hour response SLA."
    }
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <header className="site-header">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            <img src="/logo.png" alt="DPL Social AI" style={{ width: 34, height: 34 }} />
            <span>dpl<span>social ai</span></span>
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
          <p style={{ color: '#64748b' }}>Everything you need to know about DPL Social AI, 7-platform integration, and content strategy.</p>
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
