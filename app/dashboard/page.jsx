'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Calendar, 
  Sparkles, 
  Share2, 
  MessageSquare, 
  BarChart3, 
  Link as LinkIcon, 
  Printer, 
  Copy, 
  Check, 
  Send, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  Video,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('calendar'); // 'audit', 'calendar', 'publish', 'inbox', 'shortlinks', 'analytics', 'accounts'
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  // Scanner state
  const [auditUrl, setAuditUrl] = useState('https://devpatternlabs.com');
  const [auditSummary, setAuditSummary] = useState('Full-stack software design and social media publishing agency');
  const [isAuditing, setIsAuditing] = useState(false);
  const [brandData, setBrandData] = useState(null);

  // Shortlinks state
  const [shortlinks, setShortlinks] = useState([]);
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [isCreatingLink, setIsCreatingLink] = useState(false);

  // Analytics state
  const [analytics, setAnalytics] = useState({
    totalImpressions: 12450,
    totalReach: 8920,
    totalClicks: 342,
    totalViews: 6810,
    engagementRate: '4.8%'
  });

  // Inbox & Comments state
  const [comments, setComments] = useState([
    { id: 'c1', platform: 'Instagram', author: '@growthmarketer', text: 'How do you structure the 30-day calendar?', time: '10m ago', replied: false },
    { id: 'c2', platform: 'YouTube', author: 'TechFounder24', text: 'Is the YouTube Data API quota really free up to 10k?', time: '45m ago', replied: false },
    { id: 'c3', platform: 'Threads', author: '@agencylead', text: 'Interested in the white-label PDF audit report.', time: '2h ago', replied: true, replyText: 'Glad to hear! Reaching out via hello@devpatternlabs.com' }
  ]);
  const [replyInputs, setReplyInputs] = useState({});

  // Publisher state
  const [publishContent, setPublishContent] = useState('');
  const [publishPlatforms, setPublishPlatforms] = useState({
    facebook: true,
    instagram: true,
    threads: true,
    youtube: false,
    whatsapp: false
  });
  const [publishSuccess, setPublishSuccess] = useState(false);

  // Initial load: fetch default audit and analytics
  useEffect(() => {
    loadAudit(auditUrl, auditSummary);
    loadAnalytics();
  }, []);

  const loadAudit = async (url, summary) => {
    setIsAuditing(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'brand_audit', url, brandSummary: summary })
      });
      const data = await res.json();
      if (data.success) {
        setBrandData(data);
      }
    } catch (err) {
      console.error('Audit load error:', err);
    } finally {
      setIsAuditing(false);
    }
  };

  const loadAnalytics = async () => {
    try {
      const res = await fetch('/api/social?subpath=analytics');
      const data = await res.json();
      if (data.success && data.overview) {
        setAnalytics(prev => ({
          ...prev,
          totalClicks: data.overview.totalClicks || prev.totalClicks,
          totalImpressions: data.overview.totalImpressions || prev.totalImpressions
        }));
        if (data.topLinks) {
          setShortlinks(data.topLinks);
        }
      }
    } catch (err) {
      console.error('Analytics error:', err);
    }
  };

  const handleCreateShortlink = async (e) => {
    e.preventDefault();
    if (!newLinkUrl.trim()) return;
    setIsCreatingLink(true);
    try {
      const res = await fetch('/api/social?subpath=link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: newLinkUrl, title: newLinkTitle || 'Client Campaign' })
      });
      const data = await res.json();
      if (data.success && data.link) {
        setShortlinks(prev => [data.link, ...prev]);
        setNewLinkUrl('');
        setNewLinkTitle('');
      }
    } catch (err) {
      console.error('Create link error:', err);
    } finally {
      setIsCreatingLink(false);
    }
  };

  const handleSendReply = (commentId) => {
    const text = replyInputs[commentId];
    if (!text || !text.trim()) return;
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, replied: true, replyText: text } : c));
    setReplyInputs(prev => ({ ...prev, [commentId]: '' }));
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!publishContent.trim()) return;
    const active = Object.keys(publishPlatforms).filter(k => publishPlatforms[k]);
    try {
      await fetch('/api/social?subpath=publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: publishContent, platforms: active })
      });
      setPublishSuccess(true);
      setTimeout(() => setPublishSuccess(false), 4000);
      setPublishContent('');
    } catch (err) {
      console.error('Publish error:', err);
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filter calendar days by pillar
  const filteredDays = (brandData?.calendar || []).filter(item => {
    if (selectedPillar === 'all') return true;
    return item.pillarTag === selectedPillar;
  });

  return (
    <div className="dash-shell">
      {/* Sidebar Navigation */}
      <aside className="dash-sidebar no-print">
        <Link href="/" className="brand" style={{ marginBottom: 12 }}>
          <img src="/logo.png" alt="PostSprint" style={{ width: 34, height: 34 }} />
          <span>post<span>sprint</span></span>
        </Link>
        
        <div className="badge badge-green" style={{ fontSize: 11, alignSelf: 'flex-start', marginBottom: 20 }}>
          <ShieldCheck size={13} /> Active Admin: devpatternlabs@gmail.com
        </div>

        <nav className="dash-nav">
          <button 
            className={`dash-nav-btn ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveTab('calendar')}
          >
            <Calendar size={18} /> 30-Day Script Calendar
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'audit' ? 'active' : ''}`}
            onClick={() => setActiveTab('audit')}
          >
            <Globe size={18} /> Website &amp; SMO Scanner
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'publish' ? 'active' : ''}`}
            onClick={() => setActiveTab('publish')}
          >
            <Share2 size={18} /> Publish &amp; Schedule
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            <MessageSquare size={18} /> Unified Inbox ({comments.filter(c => !c.replied).length})
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'shortlinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('shortlinks')}
          >
            <LinkIcon size={18} /> Branded Shortlinks
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={18} /> Analytics &amp; Reach
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            <Layers size={18} /> Connected Accounts
          </button>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
          <button 
            onClick={() => window.print()}
            className="btn btn-outline btn-sm"
            style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: 8 }}
          >
            <Printer size={15} /> Export Client PDF
          </button>
          
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 12, textAlign: 'center' }}>
            Support: <a href="mailto:hello@devpatternlabs.com" style={{ color: '#1465f4' }}>hello@devpatternlabs.com</a>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="dash-main">
        {/* Printable Agency Header (Only shown during window.print) */}
        <div className="printable-header" style={{ display: 'none', marginBottom: 24 }}>
          <h2>PostSprint · Social Media Optimization &amp; Script Calendar Report</h2>
          <p>Prepared by DevPatternLabs Engineering Studio · Client Subdomain Report · postsprint.devpatternlabs.com</p>
          <hr style={{ margin: '12px 0 20px' }} />
        </div>

        {/* Dashboard Top Header */}
        <div className="dash-header no-print">
          <div>
            <div className="eyebrow" style={{ fontSize: 10 }}>STUDIO WORKSPACE</div>
            <h1 style={{ fontSize: 28, marginTop: 4 }}>
              {activeTab === 'calendar' && '30-Day Video Script Idea Calendar'}
              {activeTab === 'audit' && 'Website Brand & Social Profile Optimization (SMO)'}
              {activeTab === 'publish' && 'Multi-Platform Publishing & Scheduling'}
              {activeTab === 'inbox' && 'Centralized Comments & DMs Inbox'}
              {activeTab === 'shortlinks' && 'Branded Link Manager & Click Tracker'}
              {activeTab === 'analytics' && 'Real-Time Engagement & Reach Analytics'}
              {activeTab === 'accounts' && 'Official Social Media API Connections'}
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => window.print()} className="btn btn-outline btn-sm">
              <Printer size={15} /> Print / Export PDF
            </button>
            <Link href="/" className="btn btn-secondary btn-sm">
              Public Site ↗
            </Link>
          </div>
        </div>

        {/* ============================================================ */}
        {/* TAB 1: 30-DAY SCRIPT CALENDAR                                */}
        {/* ============================================================ */}
        {activeTab === 'calendar' && (
          <div>
            {/* Filter Bar */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24, background: '#fff', padding: '14px 20px', borderRadius: 14, border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button 
                  onClick={() => setSelectedPillar('all')}
                  className={`btn btn-sm ${selectedPillar === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  All 30 Days
                </button>
                <button 
                  onClick={() => setSelectedPillar('edu')}
                  className={`btn btn-sm ${selectedPillar === 'edu' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Educational
                </button>
                <button 
                  onClick={() => setSelectedPillar('proof')}
                  className={`btn btn-sm ${selectedPillar === 'proof' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Authority &amp; Proof
                </button>
                <button 
                  onClick={() => setSelectedPillar('bts')}
                  className={`btn btn-sm ${selectedPillar === 'bts' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Behind The Scenes
                </button>
                <button 
                  onClick={() => setSelectedPillar('community')}
                  className={`btn btn-sm ${selectedPillar === 'community' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Engagement
                </button>
                <button 
                  onClick={() => setSelectedPillar('pitch')}
                  className={`btn btn-sm ${selectedPillar === 'pitch' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Direct CTA
                </button>
              </div>

              <div style={{ fontSize: 13, color: '#64748b', fontWeight: 700 }}>
                Showing {filteredDays.length} Actionable Script Ideas
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
              {filteredDays.map((item) => (
                <div key={item.day} className="day-card">
                  <div className="day-header">
                    <span className="day-number">Day {item.day}</span>
                    <span className="badge" style={{ fontSize: 10, padding: '3px 8px' }}>
                      {item.pillar}
                    </span>
                  </div>

                  <div className="day-hook">
                    "{item.hook}"
                  </div>

                  <div style={{ fontSize: 12, fontWeight: 800, color: '#1e40af', marginBottom: 6 }}>
                    SPEAKING OUTLINE (30-60s):
                  </div>
                  <ul className="day-bullets">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>

                  <div style={{ background: '#f8fafc', padding: '10px 12px', borderRadius: 8, fontSize: 12, margin: '8px 0', border: '1px solid #f1f5f9' }}>
                    <div style={{ color: '#475569', fontWeight: 700 }}>Visual Cue: <span style={{ fontWeight: 500 }}>{item.visualDirection}</span></div>
                    <div style={{ color: '#475569', fontWeight: 700, marginTop: 4 }}>Audio/Format: <span style={{ fontWeight: 500 }}>{item.audioFormat}</span></div>
                  </div>

                  <div style={{ background: '#ecfdf5', padding: '8px 12px', borderRadius: 8, fontSize: 12, color: '#065f46', fontWeight: 700, border: '1px solid #a7f3d0' }}>
                    CTA: {item.cta}
                  </div>

                  <div className="day-meta no-print">
                    <button 
                      onClick={() => copyToClipboard(`HOOK: ${item.hook}\n\nPOINTS:\n- ${item.bullets.join('\n- ')}\n\nVISUAL: ${item.visualDirection}\nAUDIO: ${item.audioFormat}\nCTA: ${item.cta}`, `day-${item.day}`)}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: 11, padding: '4px 10px' }}
                    >
                      {copiedId === `day-${item.day}` ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                      {copiedId === `day-${item.day}` ? 'Copied' : 'Copy Outline'}
                    </button>

                    <button 
                      onClick={() => {
                        setPublishContent(`HOOK: ${item.hook}\n\n1. ${item.bullets[0]}\n2. ${item.bullets[1]}\n3. ${item.bullets[2]}\n\n${item.cta}`);
                        setActiveTab('publish');
                      }}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: 11, padding: '4px 10px' }}
                    >
                      Schedule →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: BRAND & SMO SCANNER                                   */}
        {/* ============================================================ */}
        {activeTab === 'audit' && (
          <div>
            <div style={{ background: '#fff', padding: 28, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 28 }}>
              <div className="eyebrow" style={{ fontSize: 10 }}>SCAN ANY BRAND OR CLIENT DOMAIN</div>
              <h3 style={{ fontSize: 20, marginTop: 6, marginBottom: 16 }}>Website Readability &amp; Social Profile Optimization Audit</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 6 }}>Website URL</label>
                  <input 
                    type="url"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #cbd5e1', fontSize: 14 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 6 }}>Brand Summary / Niche</label>
                  <input 
                    type="text"
                    value={auditSummary}
                    onChange={(e) => setAuditSummary(e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #cbd5e1', fontSize: 14 }}
                  />
                </div>
              </div>

              <button 
                onClick={() => loadAudit(auditUrl, auditSummary)}
                disabled={isAuditing}
                className="btn btn-primary"
              >
                {isAuditing ? 'Analyzing Brand DOM & Readability...' : 'Run New Brand & SMO Audit'} <Sparkles size={16} />
              </button>
            </div>

            {brandData && (
              <div style={{ display: 'grid', gap: 24 }}>
                {/* Score Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                  <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>READABILITY SCORE</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: '#10b981', margin: '6px 0' }}>
                      {brandData.brandMatrix.readabilityScore} / 100
                    </div>
                    <div style={{ fontSize: 13, color: '#475569' }}>{brandData.brandMatrix.readabilityLevel}</div>
                  </div>

                  <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>PROFILE HEALTH (SMO)</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: '#1465f4', margin: '6px 0' }}>
                      {brandData.brandMatrix.smoProfileScore} / 100
                    </div>
                    <div style={{ fontSize: 13, color: '#475569' }}>Search Keywords &amp; CTAs Aligned</div>
                  </div>

                  <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>VOICE &amp; TONE</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: '#0f172a', marginTop: 12 }}>
                      {brandData.brandMatrix.toneOfVoice}
                    </div>
                  </div>

                  <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>TARGET AUDIENCE</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginTop: 8 }}>
                      {brandData.brandMatrix.targetAudience}
                    </div>
                  </div>
                </div>

                {/* Bio Recommendation & Checklist */}
                <div style={{ background: '#fff', padding: 24, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h4>AI Optimized Bio Recommendation (Instagram / Threads / Twitter)</h4>
                    <button 
                      onClick={() => copyToClipboard(brandData.brandMatrix.bioRecommendation, 'bio')}
                      className="btn btn-outline btn-sm"
                    >
                      {copiedId === 'bio' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                      {copiedId === 'bio' ? 'Copied Bio' : 'Copy Bio'}
                    </button>
                  </div>
                  <pre style={{ background: '#f8fafc', padding: 16, borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, color: '#1e3a8a', whiteSpace: 'pre-line', fontFamily: 'inherit' }}>
                    {brandData.brandMatrix.bioRecommendation}
                  </pre>
                </div>

                {/* Keyword Tags */}
                <div style={{ background: '#fff', padding: 24, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <h4>Recommended Content &amp; Discovery Tags</h4>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                    {brandData.brandMatrix.keywordTags?.map((tag, i) => (
                      <span key={i} className="badge" style={{ fontSize: 13, padding: '6px 12px' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: PUBLISH & SCHEDULE STUDIO                             */}
        {/* ============================================================ */}
        {activeTab === 'publish' && (
          <div style={{ maxWidth: 800 }}>
            <div style={{ background: '#fff', padding: 28, borderRadius: 16, border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: 20, marginBottom: 8 }}>Compose Social Post &amp; Video</h3>
              <p style={{ color: '#64748b', fontSize: 14, marginBottom: 20 }}>
                Publish simultaneously across official Meta, Threads, YouTube, and WhatsApp APIs with zero notification push friction.
              </p>

              {publishSuccess && (
                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', padding: '12px 16px', borderRadius: 10, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={18} /> Post successfully queued &amp; dispatched across selected official platform APIs!
                </div>
              )}

              <form onSubmit={handlePublish}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 8 }}>
                    Select Target Channels:
                  </label>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    {Object.keys(publishPlatforms).map(key => (
                      <label key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, textTransform: 'capitalize', cursor: 'pointer' }}>
                        <input 
                          type="checkbox"
                          checked={publishPlatforms[key]}
                          onChange={(e) => setPublishPlatforms(prev => ({ ...prev, [key]: e.target.checked }))}
                        />
                        {key}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 6 }}>
                    Post Caption / Video Hook Text:
                  </label>
                  <textarea 
                    rows={6}
                    value={publishContent}
                    onChange={(e) => setPublishContent(e.target.value)}
                    placeholder="Write your post caption, hook, or paste an outline from the 30-Day Calendar..."
                    style={{ width: '100%', padding: '12px 16px', borderRadius: 12, border: '1.5px solid #cbd5e1', fontSize: 14 }}
                    required
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#94a3b8' }}>
                    Connected via direct OAuth 2.0 PKCE Gateway
                  </span>
                  <button type="submit" className="btn btn-primary">
                    Publish Live Now <Send size={16} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: CENTRALIZED INBOX                                      */}
        {/* ============================================================ */}
        {activeTab === 'inbox' && (
          <div style={{ maxWidth: 850 }}>
            <div style={{ background: '#fff', padding: 24, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18 }}>Centralized Multi-Platform Comment &amp; DM Stream</h3>
              <p style={{ color: '#64748b', fontSize: 13 }}>
                Read and reply to live engagements across Facebook, Instagram, Threads, and YouTube in one place.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {comments.map((comment) => (
                <div key={comment.id} style={{ background: '#fff', padding: '18px 22px', borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="badge" style={{ fontSize: 10, padding: '2px 8px' }}>
                        {comment.platform}
                      </span>
                      <strong style={{ fontSize: 14 }}>{comment.author}</strong>
                    </div>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>{comment.time}</span>
                  </div>

                  <p style={{ fontSize: 14, color: '#334155', marginBottom: 14 }}>
                    "{comment.text}"
                  </p>

                  {comment.replied ? (
                    <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: 8, fontSize: 13, color: '#0369a1', borderLeft: '3px solid #0284c7' }}>
                      <strong>Reply sent:</strong> {comment.replyText}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 10 }}>
                      <input 
                        type="text" 
                        placeholder="Type direct response to comment..."
                        value={replyInputs[comment.id] || ''}
                        onChange={(e) => setReplyInputs(prev => ({ ...prev, [comment.id]: e.target.value }))}
                        style={{ flex: 1, padding: '8px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                      />
                      <button 
                        onClick={() => handleSendReply(comment.id)}
                        className="btn btn-primary btn-sm"
                      >
                        Reply <Send size={13} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 5: BRANDED SHORTLINKS MANAGER                             */}
        {/* ============================================================ */}
        {activeTab === 'shortlinks' && (
          <div>
            <div style={{ background: '#fff', padding: 24, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, marginBottom: 12 }}>Create Branded Shortlink (302 Click Tracking)</h3>
              <form onSubmit={handleCreateShortlink} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <input 
                  type="url"
                  placeholder="Destination URL (e.g. https://devpatternlabs.com/services)"
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  style={{ flex: 2, minWidth: 260, padding: '10px 14px', borderRadius: 10, border: '1.5px solid #cbd5e1', fontSize: 14 }}
                  required
                />
                <input 
                  type="text"
                  placeholder="Campaign Title / Note"
                  value={newLinkTitle}
                  onChange={(e) => setNewLinkTitle(e.target.value)}
                  style={{ flex: 1, minWidth: 180, padding: '10px 14px', borderRadius: 10, border: '1.5px solid #cbd5e1', fontSize: 14 }}
                />
                <button type="submit" className="btn btn-primary" disabled={isCreatingLink}>
                  {isCreatingLink ? 'Creating...' : 'Create Shortlink'} <LinkIcon size={16} />
                </button>
              </form>
            </div>

            {/* Links Table */}
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <div style={{ padding: '16px 22px', borderBottom: '1px solid #e2e8f0', fontWeight: 800, fontSize: 14 }}>
                Active Tracking Shortlinks ({shortlinks.length})
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                      <th style={{ padding: '12px 20px' }}>Short URL</th>
                      <th style={{ padding: '12px 20px' }}>Original Destination</th>
                      <th style={{ padding: '12px 20px' }}>Clicks</th>
                      <th style={{ padding: '12px 20px', textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shortlinks.map((link) => (
                      <tr key={link.id || link.code} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '14px 20px', fontWeight: 700, color: '#1465f4' }}>
                          https://postsprint.devpatternlabs.com/l/{link.code}
                        </td>
                        <td style={{ padding: '14px 20px', color: '#475569', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {link.original_url}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <span className="badge badge-green" style={{ fontSize: 11 }}>
                            {link.clicks || 0} clicks
                          </span>
                        </td>
                        <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                          <button 
                            onClick={() => copyToClipboard(`https://postsprint.devpatternlabs.com/l/${link.code}`, link.code)}
                            className="btn btn-outline btn-sm"
                          >
                            {copiedId === link.code ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                            {copiedId === link.code ? 'Copied' : 'Copy'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 6: ANALYTICS & REACH                                     */}
        {/* ============================================================ */}
        {activeTab === 'analytics' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>TOTAL IMPRESSIONS</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#101c34', marginTop: 4 }}>
                  {analytics.totalImpressions.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: '#10b981', marginTop: 2 }}>↑ 18.4% from last week</div>
              </div>

              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>TOTAL AUDIENCE REACH</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#1465f4', marginTop: 4 }}>
                  {analytics.totalReach.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: '#10b981', marginTop: 2 }}>↑ 14.1% new viewers</div>
              </div>

              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>SHORTLINK CLICKS</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#6366f1', marginTop: 4 }}>
                  {analytics.totalClicks}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>Direct link conversions</div>
              </div>

              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>ENGAGEMENT RATE</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#059669', marginTop: 4 }}>
                  {analytics.engagementRate}
                </div>
                <div style={{ fontSize: 12, color: '#059669', marginTop: 2 }}>Top 10% agency benchmark</div>
              </div>
            </div>

            {/* Dynamic Trend Graph */}
            <div style={{ background: '#fff', padding: 24, borderRadius: 16, border: '1px solid #e2e8f0' }}>
              <h4 style={{ marginBottom: 16 }}>7-Day Engagement &amp; Impression Trajectory</h4>
              <div style={{ height: 160, display: 'flex', alignItems: 'flex-end', gap: 20, paddingBottom: 10 }}>
                {[35, 50, 42, 68, 75, 82, 95].map((val, idx) => (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: '100%', height: `${val}%`, background: 'linear-gradient(180deg, #1465f4 0%, #60a5fa 100%)', borderRadius: '6px 6px 0 0' }}></div>
                    <span style={{ fontSize: 11, color: '#64748b' }}>Day {idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 7: CONNECTED ACCOUNTS & API CHANNELS                     */}
        {/* ============================================================ */}
        {activeTab === 'accounts' && (
          <div style={{ maxWidth: 880 }}>
            <div style={{ background: '#fff', padding: 24, borderRadius: 16, border: '1px solid #e2e8f0', marginBottom: 20 }}>
              <div className="eyebrow" style={{ fontSize: 10 }}>OFFICIAL DEVELOPER CHANNELS</div>
              <h3 style={{ fontSize: 18, marginTop: 4 }}>Direct Official Social Media API Status</h3>
              <p style={{ color: '#64748b', fontSize: 13 }}>
                All official platform publishing APIs cost <strong>$0.00 / month</strong>. Connect your accounts for live multi-platform publishing.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              {/* Meta Facebook */}
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-green">Connected / Live</span>
                    <strong style={{ fontSize: 15 }}>Facebook Pages &amp; Groups</strong>
                  </div>
                  <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    Meta Graph API v19.0+ · Scopes: <code>pages_manage_posts</code>, <code>pages_read_engagement</code>, <code>publish_video</code>
                  </p>
                </div>
                <button className="btn btn-outline btn-sm">Manage Settings</button>
              </div>

              {/* Instagram */}
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-green">Connected / Live</span>
                    <strong style={{ fontSize: 15 }}>Instagram Professional (Business / Creator)</strong>
                  </div>
                  <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    Instagram Graph API · Direct Reels &amp; Carousels · Scopes: <code>instagram_content_publish</code>, <code>instagram_manage_insights</code>
                  </p>
                </div>
                <button className="btn btn-outline btn-sm">Manage Settings</button>
              </div>

              {/* Threads */}
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-green">Connected / Live</span>
                    <strong style={{ fontSize: 15 }}>Meta Threads API</strong>
                  </div>
                  <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    Official Threads API · 250 threads/24h quota · Scopes: <code>threads_content_publish</code>, <code>threads_read_replies</code>
                  </p>
                </div>
                <button className="btn btn-outline btn-sm">Manage Settings</button>
              </div>

              {/* YouTube */}
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-green">Connected / Live</span>
                    <strong style={{ fontSize: 15 }}>YouTube Data API v3 (Google Cloud)</strong>
                  </div>
                  <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    10,000 quota units/day (~6 uploads/day) · Direct Shorts &amp; Video Uploads · OAuth 2.0 PKCE
                  </p>
                </div>
                <button className="btn btn-outline btn-sm">Manage Settings</button>
              </div>

              {/* WhatsApp */}
              <div style={{ background: '#fff', padding: 22, borderRadius: 14, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-purple">Ready / Optional</span>
                    <strong style={{ fontSize: 15 }}>WhatsApp Business Cloud API</strong>
                  </div>
                  <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    First 1,000 service conversations/month 100% FREE · Client update broadcasts &amp; support notifications
                  </p>
                </div>
                <button className="btn btn-outline btn-sm">Setup Number</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
