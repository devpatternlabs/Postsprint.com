'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, ChevronUp, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How do I connect Facebook Pages and Groups to PostSprint?",
      a: "Navigate to Meta for Developers (developers.facebook.com), create a Business App, add Facebook Login for Business, and configure the OAuth Redirect URI to https://postsprint.devpatternlabs.com/api/social?subpath=callback. Grant pages_show_list, pages_read_engagement, pages_manage_posts, and publish_video. PostSprint automatically exchanges your short-lived token for a 60-day token via Meta's fb_exchange_token endpoint."
    },
    {
      q: "How do I connect Instagram Professional or Creator accounts?",
      a: "Ensure your Instagram account is switched to a Professional (Business or Creator) profile in the Instagram mobile app, then link it to your Facebook Page in Meta Business Suite. In your Meta Developer App, add the Instagram Graph API product. Required permissions are instagram_basic, instagram_content_publish, instagram_manage_insights, and instagram_manage_comments."
    },
    {
      q: "How do I connect the Meta Threads API?",
      a: "In Meta for Developers, add the Threads API product to your Business App and add https://postsprint.devpatternlabs.com/api/social?subpath=callback to the redirect URI list. Authorize threads_basic, threads_content_publish, and threads_read_replies. Meta includes a generous rate limit of 250 published threads per rolling 24 hours per account."
    },
    {
      q: "How do I connect YouTube using Google Cloud Console and YouTube Data API v3?",
      a: "Open Google Cloud Console (console.cloud.google.com), create project 'PostSprint-Publisher', enable 'YouTube Data API v3', and configure your OAuth consent screen with support email hello@devpatternlabs.com. Create a Web application OAuth Client ID with redirect URI https://postsprint.devpatternlabs.com/api/social?subpath=callback. Scopes: https://www.googleapis.com/auth/youtube.upload and https://www.googleapis.com/auth/youtube.readonly."
    },
    {
      q: "How do I connect WhatsApp Business Cloud API?",
      a: "Add WhatsApp in Meta for Developers, assign a business phone number, and generate a System User permanent access token with whatsapp_business_management and whatsapp_business_messaging. Configure webhook callback to https://postsprint.devpatternlabs.com/api/social?subpath=webhook. The first 1,000 service conversations every month are 100% free."
    },
    {
      q: "Are there platform fees for Facebook, Instagram, Threads, and YouTube?",
      a: "Meta Graph API (Facebook & Instagram), Meta Threads API, and Google YouTube Data API v3 are 100% FREE ($0.00/month). Meta charges nothing for publishing or insights. Google Cloud provides 10,000 units/day free quota (~6 video uploads/day), and free quota extensions can be requested at $0 cost via audit form."
    },
    {
      q: "What does the AI Website & Brand Scanner do?",
      a: "PostSprint analyzes your website DOM to extract value propositions, tone of voice, target audience, and readability scores. It then formats this into an optimized social bio recommendation and a full 30-day video script calendar with hooks, visual directions, and CTAs."
    },
    {
      q: "How does the Centralized Multi-Platform Inbox work?",
      a: "PostSprint receives webhooks from connected social platforms and displays incoming comments and direct messages in a single screen. You can reply directly without switching between different native apps."
    },
    {
      q: "How do branded shortlinks (/l/:code) work?",
      a: "PostSprint creates short redirect links with high-speed 302 HTTP status codes, logging timestamp, IP, referrer, and user agent to record real clicks before forwarding visitors to your destination URL."
    },
    {
      q: "Who do I reach out to for technical engineering support?",
      a: "For developer console approvals, custom OAuth scopes, or subdomain setup, email our dedicated engineering team directly at hello@devpatternlabs.com. We guarantee a 24-hour response SLA."
    }
  ];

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

        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="eyebrow"><span className="dot"></span>HELP &amp; FREQUENTLY ASKED QUESTIONS</div>
          <h1 style={{ fontSize: 36, margin: '12px 0' }}>Everything You Need to Know</h1>
          <p style={{ color: '#64748b' }}>Detailed instructions on social media API connections, scopes, platform fees, and developer support.</p>
        </div>

        {/* FAQs */}
        <div style={{ display: 'grid', gap: 14 }}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i} 
                style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  style={{ width: '100%', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', fontWeight: 800, fontSize: 16, color: '#0f172a' }}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={20} color="#1465f4" /> : <ChevronDown size={20} color="#64748b" />}
                </button>
                {isOpen && (
                  <div style={{ padding: '0 24px 22px', fontSize: 14, lineHeight: 1.8, color: '#475569', borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Card */}
        <div style={{ marginTop: 40, background: '#eff6ff', borderRadius: 20, border: '1px solid #bfdbfe', padding: '32px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="eyebrow" style={{ fontSize: 10, color: '#1d4ed8' }}>DEDICATED DEVELOPER DESK</div>
            <h3 style={{ fontSize: 20, color: '#1e3a8a', marginTop: 4 }}>Need Help Connecting Your Accounts?</h3>
            <p style={{ color: '#1e40af', fontSize: 13, marginTop: 4 }}>
              Our engineering team responds within 24 hours to assist with developer console setup and subdomain DNS.
            </p>
          </div>
          <a href="mailto:hello@devpatternlabs.com" className="btn btn-primary">
            <Mail size={16} /> Contact hello@devpatternlabs.com
          </a>
        </div>
      </main>
    </div>
  );
}
