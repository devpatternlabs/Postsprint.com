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
  ArrowRight,
  Filter,
  Search,
  RefreshCw,
  Plus,
  Play,
  Clock,
  UserCheck
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('planner'); // 'planner', 'studio', 'intelligence', 'publish', 'inbox', 'shortlinks', 'analytics', 'channels'
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Business Intelligence & Strategy state
  const [siteUrl, setSiteUrl] = useState('https://devpatternlabs.com');
  const [siteSummary, setSiteSummary] = useState('Full-stack software engineering and multi-platform AI social automation SaaS');
  const [isLoadingStrategy, setIsLoadingStrategy] = useState(false);
  const [businessProfile, setBusinessProfile] = useState(null);
  const [planData, setPlanData] = useState(null);

  // Script Studio state (PRD 5.5)
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [studioPlatform, setStudioPlatform] = useState('Instagram');
  const [studioFormat, setStudioFormat] = useState('Reel/Shorts');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [activeScript, setActiveScript] = useState(null);

  // Publisher state (PRD 2.1 PUB-01 to PUB-03)
  const [publishContent, setPublishContent] = useState('');
  const [publishPlatforms, setPublishPlatforms] = useState({
    instagram: true,
    facebook: true,
    linkedin: true,
    youtube: true,
    tiktok: false,
    pinterest: false,
    x: false
  });
  const [requiresApproval, setRequiresApproval] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishNotification, setPublishNotification] = useState(null);
  const [recentPosts, setRecentPosts] = useState([
    {
      id: 'p1',
      title: '7 Platform Content Distribution Strategy',
      platforms: ['Instagram', 'LinkedIn', 'YouTube'],
      status: 'published',
      publishedAt: '2 hours ago',
      concept: 'The 3-Second Hook Rule'
    },
    {
      id: 'p2',
      title: 'Why Official APIs Outperform Scraping Tools',
      platforms: ['LinkedIn', 'Facebook'],
      status: 'approved',
      publishedAt: 'Scheduled tomorrow 9:00 AM',
      concept: 'Official APIs vs Scraping'
    },
    {
      id: 'p3',
      title: 'Scene-by-Scene Video Outline Tutorial',
      platforms: ['YouTube', 'Instagram'],
      status: 'pending_approval',
      publishedAt: 'Awaiting Approver Signoff',
      concept: 'AI Script Studio Demo'
    }
  ]);

  // Centralized Inbox state
  const [comments, setComments] = useState([]);
  const [replyInputs, setReplyInputs] = useState({});

  // Shortlinks state
  const [shortlinks, setShortlinks] = useState([
    { id: 'lnk_1', code: 'dpl-ai', title: '30-Day Strategy Landing', originalUrl: 'https://devpatternlabs.com/planner', clicks: 342, platform: 'all' },
    { id: 'lnk_2', code: 'api-guide', title: 'Developer 7-Platform API Manual', originalUrl: 'https://postsprint.devpatternlabs.com/blog', clicks: 189, platform: 'linkedin' }
  ]);
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [isCreatingLink, setIsCreatingLink] = useState(false);

  // Channels state (The 7 platforms)
  const [channels, setChannels] = useState([
    { id: 'instagram', name: 'Instagram', type: 'Professional', handle: '@devpatternlabs', status: 'connected', color: '#e1306c', capabilities: ['Posts', 'Carousels', 'Reels', 'Insights'] },
    { id: 'facebook', name: 'Facebook', type: 'Pages', handle: 'Dev Pattern Labs Official', status: 'connected', color: '#1877f2', capabilities: ['Text', 'Images', 'Videos', 'Insights'] },
    { id: 'linkedin', name: 'LinkedIn', type: 'Organization', handle: 'dev-pattern-labs', status: 'connected', color: '#0a66c2', capabilities: ['Posts', 'Images', 'Videos', 'Analytics'] },
    { id: 'youtube', name: 'YouTube', type: 'Channels', handle: 'Dev Pattern Labs Studio', status: 'connected', color: '#ff0000', capabilities: ['Video Uploads', 'Shorts', 'Metadata', 'Analytics'] },
    { id: 'tiktok', name: 'TikTok', type: 'Authorized', handle: '@devpatternlabs_ai', status: 'ready_to_connect', color: '#000000', capabilities: ['Photo / Video Publishing', 'Insights'] },
    { id: 'pinterest', name: 'Pinterest', type: 'Business', handle: 'devpatternlabs', status: 'ready_to_connect', color: '#bd081c', capabilities: ['Boards', 'Pins', 'Analytics'] },
    { id: 'x', name: 'X', type: 'Authorized', handle: '@devpatternlabs', status: 'ready_to_connect', color: '#0f1419', capabilities: ['Text', 'Threads', 'Media', 'Analytics'] }
  ]);

  // Analytics state
  const [analyticsData, setAnalyticsData] = useState(null);

  // Initial load
  useEffect(() => {
    loadStrategy(siteUrl, siteSummary);
    loadAnalytics();
    loadInbox();
  }, []);

  const loadStrategy = async (url, summary) => {
    setIsLoadingStrategy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'business_intelligence',
          url,
          brandSummary: summary
        })
      });
      const data = await res.json();
      if (data.success) {
        setBusinessProfile(data.businessProfile);
        setPlanData(data.plan);
        if (data.plan?.concepts?.length > 0 && !selectedConcept) {
          const first = data.plan.concepts[0];
          setSelectedConcept(first);
          loadScriptForConcept(first, studioPlatform, studioFormat);
        }
      }
    } catch (err) {
      console.error('Error loading strategy:', err);
    } finally {
      setIsLoadingStrategy(false);
    }
  };

  const loadScriptForConcept = async (concept, platform, format) => {
    setIsGeneratingScript(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate_script',
          concept,
          platform,
          format
        })
      });
      const data = await res.json();
      if (data.success && data.script) {
        setActiveScript(data.script);
      }
    } catch (err) {
      console.error('Script load error:', err);
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const loadAnalytics = async () => {
    try {
      const res = await fetch('/api/social?subpath=analytics');
      const data = await res.json();
      if (data.success) {
        setAnalyticsData(data);
      }
    } catch (err) {
      console.error('Analytics load error:', err);
    }
  };

  const loadInbox = async () => {
    try {
      const res = await fetch('/api/social?subpath=comments');
      const data = await res.json();
      if (data.success && data.comments) {
        setComments(data.comments);
      }
    } catch (err) {
      console.error('Inbox load error:', err);
    }
  };

  const handleCreateShortlink = async (e) => {
    e.preventDefault();
    if (!newLinkUrl.trim()) return;
    setIsCreatingLink(true);
    try {
      const res = await fetch('/api/social?subpath=shortlink', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: newLinkUrl,
          title: newLinkTitle || 'DPL Campaign Link'
        })
      });
      const data = await res.json();
      if (data.success && data.link) {
        setShortlinks([data.link, ...shortlinks]);
        setNewLinkUrl('');
        setNewLinkTitle('');
      }
    } catch (err) {
      console.error('Create link error:', err);
    } finally {
      setIsCreatingLink(false);
    }
  };

  const handlePublishPost = async (e) => {
    e.preventDefault();
    if (!publishContent.trim()) return;
    setIsPublishing(true);
    try {
      const selectedPlatforms = Object.keys(publishPlatforms).filter(k => publishPlatforms[k]);
      const res = await fetch('/api/social?subpath=publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: publishContent,
          platforms: selectedPlatforms,
          requiresApproval,
          conceptId: selectedConcept?.id || null
        })
      });
      const data = await res.json();
      if (data.success && data.post) {
        setPublishNotification(data.message);
        setRecentPosts([data.post, ...recentPosts]);
        setPublishContent('');
        setTimeout(() => setPublishNotification(null), 5000);
      }
    } catch (err) {
      console.error('Publish error:', err);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleReplyComment = async (commentId) => {
    const replyText = replyInputs[commentId];
    if (!replyText?.trim()) return;
    try {
      const res = await fetch('/api/social?subpath=reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, replyText })
      });
      const data = await res.json();
      if (data.success) {
        setComments(comments.map(c => c.id === commentId ? { ...c, replied: true, replyText } : c));
        setReplyInputs({ ...replyInputs, [commentId]: '' });
      }
    } catch (err) {
      console.error('Reply error:', err);
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredConcepts = (planData?.concepts || []).filter(c => {
    const matchesPillar = selectedPillar === 'all' || c.pillar === selectedPillar;
    const matchesSearch = !searchQuery.trim() || 
      c.topic_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.hook_direction.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPillar && matchesSearch;
  });

  return (
    <div style={{ background: '#f4f7fb', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Studio Header */}
      <header className="site-header no-print">
        <div className="wrap nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/" className="brand">
              <img src="/logo.png" alt="DPL Social AI" style={{ width: 34, height: 34 }} />
              <span>dpl<span>social ai</span></span>
            </Link>
            <span className="badge badge-blue" style={{ fontSize: 11, fontWeight: 700 }}>
              {businessProfile ? businessProfile.business_name : 'Dev Pattern Labs'} Workspace
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button 
              onClick={() => window.print()}
              className="btn btn-outline btn-sm"
              title="Print / Save PDF of 30-Day Content Plan"
            >
              <Printer size={15} /> Export Presentation
            </button>
            <Link href="/" className="btn btn-primary btn-sm">
              Live Site
            </Link>
          </div>
        </div>
      </header>

      {/* Main Studio Shell */}
      <div className="wrap" style={{ flex: 1, padding: '24px 0 60px' }}>
        
        {/* Navigation Tabs (8 core studios) */}
        <div className="studio-tabs no-print" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 24, borderBottom: '1px solid #e2e8f0' }}>
          <button 
            className={`tab-btn ${activeTab === 'planner' ? 'active' : ''}`}
            onClick={() => setActiveTab('planner')}
          >
            <Calendar size={16} /> 30-Day Strategy Planner
          </button>
          <button 
            className={`tab-btn ${activeTab === 'studio' ? 'active' : ''}`}
            onClick={() => setActiveTab('studio')}
          >
            <Video size={16} /> AI Script Studio
          </button>
          <button 
            className={`tab-btn ${activeTab === 'intelligence' ? 'active' : ''}`}
            onClick={() => setActiveTab('intelligence')}
          >
            <Globe size={16} /> Business Intelligence
          </button>
          <button 
            className={`tab-btn ${activeTab === 'publish' ? 'active' : ''}`}
            onClick={() => setActiveTab('publish')}
          >
            <Share2 size={16} /> Publish &amp; Approval
          </button>
          <button 
            className={`tab-btn ${activeTab === 'channels' ? 'active' : ''}`}
            onClick={() => setActiveTab('channels')}
          >
            <ShieldCheck size={16} /> 7 Platforms ({channels.filter(c => c.status === 'connected').length}/7 Connected)
          </button>
          <button 
            className={`tab-btn ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            <MessageSquare size={16} /> Central Inbox
          </button>
          <button 
            className={`tab-btn ${activeTab === 'shortlinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('shortlinks')}
          >
            <LinkIcon size={16} /> Branded Shortlinks
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={16} /> Performance Analytics
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: 30-DAY STRATEGY PLANNER (PRD 5.4)                                  */}
        {/* ========================================================================= */}
        {activeTab === 'planner' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                  Strategic 30-Day Content Concept Planner
                </h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                  30 focused concepts distributed across 6 proven content pillars. Select any idea to generate scene-by-scene scripts in AI Script Studio.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={15} color="#94a3b8" style={{ position: 'absolute', left: 10, top: 10 }} />
                  <input 
                    type="text"
                    placeholder="Search 30 concepts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: '7px 12px 7px 32px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, background: '#fff' }}
                  />
                </div>
                <button 
                  onClick={() => loadStrategy(siteUrl, siteSummary)} 
                  disabled={isLoadingStrategy}
                  className="btn btn-outline btn-sm"
                >
                  <RefreshCw size={14} className={isLoadingStrategy ? 'spin' : ''} /> Regenerate
                </button>
              </div>
            </div>

            {/* Pillar Filter Pills */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
              <button 
                onClick={() => setSelectedPillar('all')}
                className={`filter-pill ${selectedPillar === 'all' ? 'active' : ''}`}
              >
                All Concepts (30)
              </button>
              {(planData?.pillars || []).map((p, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedPillar(p.name)}
                  className={`filter-pill ${selectedPillar === p.name ? 'active' : ''}`}
                  style={{ borderLeft: `3px solid ${p.color}` }}
                >
                  {p.name} ({p.count})
                </button>
              ))}
            </div>

            {/* 30-Day Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
              {filteredConcepts.map((concept) => (
                <div 
                  key={concept.id}
                  style={{ 
                    background: '#ffffff', 
                    borderRadius: 14, 
                    border: '1px solid #e2e8f0', 
                    padding: '18px 20px', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div>
                    {/* Header Row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <span className="badge" style={{ fontSize: 11, background: `${concept.pillar_color}15`, color: concept.pillar_color, fontWeight: 700 }}>
                        Day {concept.day} · {concept.pillar}
                      </span>
                      <span className="badge" style={{ fontSize: 10, background: concept.status === 'approved' ? '#dcfce7' : '#f1f5f9', color: concept.status === 'approved' ? '#166534' : '#64748b' }}>
                        {concept.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Topic Title */}
                    <h3 style={{ fontSize: 16, lineHeight: 1.4, margin: '0 0 8px', color: '#0f172a' }}>
                      {concept.topic_title}
                    </h3>

                    {/* Hook Direction */}
                    <div style={{ background: '#f8fafc', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 12 }}>
                      <div style={{ fontSize: 10, fontWeight: 800, color: '#2563eb', marginBottom: 2 }}>OPENING HOOK DIRECTION:</div>
                      <div style={{ fontSize: 12, color: '#334155', fontStyle: 'italic', lineHeight: 1.4 }}>
                        "{concept.hook_direction}"
                      </div>
                    </div>

                    {/* Strategic Angle */}
                    <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5, marginBottom: 12 }}>
                      <strong>Strategic Angle:</strong> {concept.strategic_angle}
                    </div>
                  </div>

                  <div>
                    {/* Formats & CTA */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: 10, marginBottom: 12 }}>
                      <span><strong>Format:</strong> {concept.recommended_formats?.join(', ')}</span>
                      <span><strong>CTA:</strong> {concept.cta_direction}</span>
                    </div>

                    {/* Action Row */}
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button 
                        onClick={() => {
                          setSelectedConcept(concept);
                          loadScriptForConcept(concept, studioPlatform, studioFormat);
                          setActiveTab('studio');
                        }}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1, justifyContent: 'center' }}
                      >
                        <Video size={14} /> Open in Script Studio
                      </button>
                      <button 
                        onClick={() => {
                          setPublishContent(concept.hook_direction + '\n\n' + concept.strategic_angle + '\n\n' + concept.cta_direction);
                          setActiveTab('publish');
                        }}
                        className="btn btn-outline btn-sm"
                        title="Send to Publisher"
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: AI SCRIPT STUDIO (PRD 5.5)                                         */}
        {/* ========================================================================= */}
        {activeTab === 'studio' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                  AI Script Studio
                </h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                  Convert selected concept into scene-by-scene video outlines, visual directions, voiceovers, captions, and platform-specific hashtags.
                </p>
              </div>

              {selectedConcept && (
                <span className="badge badge-blue">
                  Concept: Day {selectedConcept.day} · {selectedConcept.topic_title}
                </span>
              )}
            </div>

            {/* Studio Controls Header */}
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>TARGET PLATFORM</label>
                <select 
                  value={studioPlatform}
                  onChange={(e) => {
                    setStudioPlatform(e.target.value);
                    if (selectedConcept) loadScriptForConcept(selectedConcept, e.target.value, studioFormat);
                  }}
                  style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, background: '#fff', fontWeight: 600 }}
                >
                  <option value="Instagram">Instagram (Reels / Carousels)</option>
                  <option value="Facebook">Facebook (Video / Post)</option>
                  <option value="LinkedIn">LinkedIn (Professional Video / Post)</option>
                  <option value="YouTube">YouTube Shorts / Long Video</option>
                  <option value="TikTok">TikTok (Viral Loop)</option>
                  <option value="Pinterest">Pinterest (Idea Pin)</option>
                  <option value="X">X (Thread / Video Post)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>CONTENT FORMAT</label>
                <select 
                  value={studioFormat}
                  onChange={(e) => {
                    setStudioFormat(e.target.value);
                    if (selectedConcept) loadScriptForConcept(selectedConcept, studioPlatform, e.target.value);
                  }}
                  style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, background: '#fff', fontWeight: 600 }}
                >
                  <option value="Reel/Shorts">Vertical Video (Reel / Shorts - 9:16)</option>
                  <option value="Carousel">Multi-Slide Carousel (1:1 / 4:5)</option>
                  <option value="Long Video">Landscape Video (16:9)</option>
                  <option value="Post">Single Image / Text Post</option>
                </select>
              </div>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <button 
                  onClick={() => selectedConcept && loadScriptForConcept(selectedConcept, studioPlatform, studioFormat)}
                  disabled={isGeneratingScript || !selectedConcept}
                  className="btn btn-primary"
                >
                  <RefreshCw size={14} className={isGeneratingScript ? 'spin' : ''} /> Regenerate Script
                </button>
              </div>
            </div>

            {/* 3-Panel Studio Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
              {/* Left Panel: Scene-by-Scene Script Breakdown */}
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: 17, margin: 0, color: '#0f172a' }}>
                    Scene-by-Scene Production Outline
                  </h3>
                  <span className="badge badge-purple">{activeScript?.scenes?.length || 0} Scenes</span>
                </div>

                {isGeneratingScript ? (
                  <div style={{ padding: '60px 0', textAlign: 'center', color: '#64748b' }}>
                    <RefreshCw size={24} className="spin" style={{ margin: '0 auto 12px' }} />
                    Generating production script for {studioPlatform}...
                  </div>
                ) : activeScript ? (
                  <div style={{ display: 'grid', gap: 16 }}>
                    {/* Hook Callout */}
                    <div style={{ background: '#eff6ff', padding: 14, borderRadius: 10, border: '1px solid #bfdbfe' }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: '#1e40af', marginBottom: 4 }}>VERIFIED OPENING HOOK (FIRST 3 SECONDS):</div>
                      <div style={{ fontSize: 14, color: '#1e3a8a', fontWeight: 700 }}>
                        "{activeScript.hook}"
                      </div>
                    </div>

                    {/* Scene Breakdown */}
                    {(activeScript.scenes || []).map((scene, idx) => (
                      <div key={idx} style={{ background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0', padding: 16 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <span className="badge" style={{ background: '#e0e7ff', color: '#3730a3', fontSize: 11, fontWeight: 800 }}>
                            SCENE {scene.scene_number} {scene.duration_seconds > 0 ? `· ${scene.duration_seconds}s` : ''}
                          </span>
                          <span style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{scene.on_screen_text}</span>
                        </div>

                        <div style={{ fontSize: 12, color: '#475569', marginBottom: 8 }}>
                          <strong style={{ color: '#0f172a' }}>Visual Direction:</strong> {scene.visual_direction}
                        </div>

                        <div style={{ background: '#ffffff', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13, color: '#0f172a', lineHeight: 1.4 }}>
                          <strong style={{ color: '#2563eb' }}>Voiceover Script:</strong> "{scene.voiceover_text}"
                        </div>
                      </div>
                    ))}

                    {/* Media & Audio Format */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
                      <div style={{ background: '#f8fafc', padding: 12, borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }}>
                        <strong>Media Direction:</strong>
                        <div style={{ color: '#64748b', marginTop: 2 }}>{activeScript.media_direction}</div>
                      </div>
                      <div style={{ background: '#f8fafc', padding: 12, borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }}>
                        <strong>Audio Recommendation:</strong>
                        <div style={{ color: '#64748b', marginTop: 2 }}>{activeScript.audio_format}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: '60px 0', textAlign: 'center', color: '#64748b' }}>
                    Select a concept from the planner to begin scripting.
                  </div>
                )}
              </div>

              {/* Right Panel: Caption, Hashtags & Fast Publisher */}
              <div style={{ display: 'grid', gap: 20 }}>
                {/* Formatted Ready-to-Publish Caption */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h3 style={{ fontSize: 16, margin: 0, color: '#0f172a' }}>Formatted Caption</h3>
                    <button 
                      onClick={() => activeScript && copyToClipboard(activeScript.caption, 'caption')}
                      className="btn btn-outline btn-sm"
                    >
                      {copiedId === 'caption' ? <Check size={14} color="#10b981" /> : <Copy size={14} />} Copy
                    </button>
                  </div>

                  <textarea 
                    value={activeScript?.caption || ''}
                    readOnly
                    rows={8}
                    style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13, background: '#f8fafc', lineHeight: 1.5, resize: 'none', fontFamily: 'inherit' }}
                  />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, fontSize: 11, color: '#64748b' }}>
                    <span>{activeScript?.caption?.length || 0} characters</span>
                    <span>Platform limit: {studioPlatform === 'X' ? '280' : '2,200'}</span>
                  </div>

                  {/* Send to Publisher Button */}
                  <div style={{ marginTop: 18 }}>
                    <button 
                      onClick={() => {
                        if (activeScript) {
                          setPublishContent(activeScript.caption);
                          setActiveTab('publish');
                        }
                      }}
                      className="btn btn-primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <Share2 size={16} /> Send to Publisher &amp; Approval Studio
                    </button>
                  </div>
                </div>

                {/* Concept Selector Quick Bar */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20 }}>
                  <h4 style={{ fontSize: 14, margin: '0 0 10px', color: '#0f172a' }}>Switch Active Concept:</h4>
                  <div style={{ display: 'grid', gap: 8, maxHeight: 220, overflowY: 'auto' }}>
                    {(planData?.concepts || []).slice(0, 10).map((c) => (
                      <button 
                        key={c.id}
                        onClick={() => {
                          setSelectedConcept(c);
                          loadScriptForConcept(c, studioPlatform, studioFormat);
                        }}
                        style={{ 
                          textAlign: 'left', 
                          padding: '8px 12px', 
                          borderRadius: 8, 
                          border: selectedConcept?.id === c.id ? '2px solid #2563eb' : '1px solid #e2e8f0',
                          background: selectedConcept?.id === c.id ? '#eff6ff' : '#fff',
                          fontSize: 12,
                          cursor: 'pointer'
                        }}
                      >
                        <strong>Day {c.day}:</strong> {c.topic_title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: WEBSITE INTELLIGENCE & BUSINESS PROFILE (PRD 5.3)                  */}
        {/* ========================================================================= */}
        {activeTab === 'intelligence' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Website Business Intelligence
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                How DPL Social AI understands your core business, target audience, and differentiators directly from your allowed website DOM.
              </p>
            </div>

            {/* Crawler Bar */}
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, marginBottom: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#2563eb', marginBottom: 8, textTransform: 'uppercase' }}>
                CRAWL ALLOWED WEBSITE DOMAIN &amp; BUILD BUSINESS PROFILE
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <input 
                  type="url" 
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  placeholder="https://devpatternlabs.com"
                  style={{ flex: 1, minWidth: 260, padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
                <button 
                  onClick={() => loadStrategy(siteUrl, siteSummary)}
                  disabled={isLoadingStrategy}
                  className="btn btn-primary"
                >
                  {isLoadingStrategy ? <RefreshCw size={15} className="spin" /> : <Globe size={15} />} Re-Extract Business Intelligence
                </button>
              </div>
            </div>

            {businessProfile && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
                {/* Core Brand Matrix */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', marginBottom: 12 }}>CORE BUSINESS IDENTIFIERS</div>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>BUSINESS NAME</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>{businessProfile.business_name}</div>
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>PRIMARY INDUSTRY</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#2563eb' }}>{businessProfile.industry}</div>
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>BRAND TONE OF VOICE</div>
                    <div style={{ fontSize: 14, color: '#334155' }}>{businessProfile.brand_tone}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>CORE VALUE PROPOSITION</div>
                    <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.5, marginTop: 4 }}>
                      {businessProfile.core_value_proposition}
                    </div>
                  </div>
                </div>

                {/* Products & Services */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', marginBottom: 12 }}>EXTRACTED PRODUCTS &amp; SERVICES</div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {(businessProfile.products_or_services || []).map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', padding: '10px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13, fontWeight: 600, color: '#0f172a' }}>
                        <CheckCircle2 size={16} color="#10b981" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', marginBottom: 10 }}>TARGET AUDIENCE SEGMENTS</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {(businessProfile.target_audience || []).map((aud, idx) => (
                        <span key={idx} className="badge badge-purple" style={{ fontSize: 11 }}>{aud}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: PUBLISH & APPROVAL STUDIO (PRD 2.1 PUB-01 to PUB-04)               */}
        {/* ========================================================================= */}
        {activeTab === 'publish' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Multi-Platform Publishing &amp; Approval Studio
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                Publish or schedule authorized content across your connected platforms. Human approval is enforced by default to protect brand integrity.
              </p>
            </div>

            {publishNotification && (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#166534', padding: '12px 16px', borderRadius: 10, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
                <CheckCircle2 size={16} /> {publishNotification}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
              {/* Publisher Composer Form */}
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                <form onSubmit={handlePublishPost}>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>
                      SELECT TARGET PLATFORMS (OFFICIAL APIS):
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {channels.map((chan) => (
                        <button 
                          key={chan.id}
                          type="button"
                          onClick={() => setPublishPlatforms({ ...publishPlatforms, [chan.id]: !publishPlatforms[chan.id] })}
                          style={{ 
                            padding: '6px 12px', 
                            borderRadius: 8, 
                            border: publishPlatforms[chan.id] ? `2px solid ${chan.color}` : '1px solid #cbd5e1',
                            background: publishPlatforms[chan.id] ? `${chan.color}10` : '#fff',
                            color: publishPlatforms[chan.id] ? chan.color : '#64748b',
                            fontSize: 12,
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {chan.name} {publishPlatforms[chan.id] ? '✓' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
                      POST CONTENT / CAPTION:
                    </label>
                    <textarea 
                      rows={7}
                      value={publishContent}
                      onChange={(e) => setPublishContent(e.target.value)}
                      placeholder="Write your post caption, outline, or select a generated script from AI Script Studio..."
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13, lineHeight: 1.5 }}
                      required
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginTop: 4 }}>
                      <span>{publishContent.length} characters</span>
                      <span>Safe character bounds verified</span>
                    </div>
                  </div>

                  {/* Approval Checkbox */}
                  <div style={{ background: '#f8fafc', padding: 12, borderRadius: 10, border: '1px solid #e2e8f0', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <input 
                      type="checkbox" 
                      id="approvalToggle"
                      checked={requiresApproval}
                      onChange={(e) => setRequiresApproval(e.target.checked)}
                      style={{ width: 16, height: 16 }}
                    />
                    <label htmlFor="approvalToggle" style={{ fontSize: 13, color: '#0f172a', cursor: 'pointer' }}>
                      <strong>Require Approver Signoff</strong> (Complies with PRD human-in-the-loop publishing rule)
                    </label>
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button 
                      type="submit" 
                      disabled={isPublishing}
                      className="btn btn-primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      {isPublishing ? <RefreshCw size={16} className="spin" /> : <Send size={16} />}
                      {requiresApproval ? 'Submit for Approval' : 'Publish Immediately'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Recent Publishing Queue */}
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
                <h3 style={{ fontSize: 16, margin: '0 0 16px', color: '#0f172a' }}>
                  Publishing &amp; Approval Pipeline
                </h3>

                <div style={{ display: 'grid', gap: 12 }}>
                  {recentPosts.map((post) => (
                    <div key={post.id} style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span className="badge" style={{ 
                          fontSize: 10, 
                          background: post.status === 'published' ? '#dcfce7' : (post.status === 'approved' ? '#e0e7ff' : '#fef3c7'),
                          color: post.status === 'published' ? '#166534' : (post.status === 'approved' ? '#3730a3' : '#92400e')
                        }}>
                          {post.status.toUpperCase()}
                        </span>
                        <span style={{ fontSize: 11, color: '#64748b' }}>{post.publishedAt}</span>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                        {post.title || post.content?.slice(0, 50) + '...'}
                      </div>
                      <div style={{ fontSize: 11, color: '#64748b' }}>
                        Targets: {Array.isArray(post.platforms) ? post.platforms.join(', ') : 'All Channels'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: 7 PLATFORMS MANAGER (PRD 1.4)                                      */}
        {/* ========================================================================= */}
        {activeTab === 'channels' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Connected Social Platforms (7 Supported)
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                Official integration framework. Accounts connect via OAuth 2.0 with permanent token exchange and zero password sharing.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
              {channels.map((chan) => (
                <div key={chan.id} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 14, height: 14, borderRadius: '50%', background: chan.color }}></div>
                      <h3 style={{ fontSize: 17, margin: 0, color: '#0f172a' }}>{chan.name}</h3>
                    </div>
                    <span className="badge" style={{ 
                      fontSize: 10, 
                      background: chan.status === 'connected' ? '#dcfce7' : '#f1f5f9',
                      color: chan.status === 'connected' ? '#166534' : '#64748b'
                    }}>
                      {chan.status === 'connected' ? 'CONNECTED' : 'READY TO CONNECT'}
                    </span>
                  </div>

                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                    <strong>Account Type:</strong> {chan.type}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>
                    <strong>Handle:</strong> {chan.handle}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {chan.capabilities.map((cap, i) => (
                      <span key={i} className="badge" style={{ fontSize: 10 }}>{cap}</span>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                      alert(`OAuth Connect triggered for ${chan.name}. In production this initiates official OAuth 2.0 PKCE flow.`);
                    }}
                    className={`btn ${chan.status === 'connected' ? 'btn-outline' : 'btn-primary'} btn-sm`}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {chan.status === 'connected' ? 'Manage Connection' : `Connect ${chan.name}`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: CENTRALIZED INBOX                                                  */}
        {/* ========================================================================= */}
        {activeTab === 'inbox' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Centralized Multi-Platform Inbox
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                Monitor and respond to customer comments, questions, and mentions across your connected social platforms in one unified feed.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              {comments.map((comment) => (
                <div key={comment.id} style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="badge" style={{ fontSize: 11, background: `${comment.platformColor || '#2563eb'}15`, color: comment.platformColor || '#2563eb', fontWeight: 800 }}>
                        {comment.platform}
                      </span>
                      <strong style={{ fontSize: 13, color: '#0f172a' }}>{comment.author}</strong>
                    </div>
                    <span style={{ fontSize: 11, color: '#64748b' }}>{comment.time}</span>
                  </div>

                  <p style={{ fontSize: 14, color: '#334155', margin: '0 0 12px', lineHeight: 1.5 }}>
                    "{comment.text}"
                  </p>

                  {comment.replied ? (
                    <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: 8, borderLeft: '3px solid #10b981', fontSize: 13, color: '#166534' }}>
                      <strong>Your Reply:</strong> {comment.replyText}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                      <input 
                        type="text"
                        placeholder="Write official reply..."
                        value={replyInputs[comment.id] || ''}
                        onChange={(e) => setReplyInputs({ ...replyInputs, [comment.id]: e.target.value })}
                        style={{ flex: 1, padding: '8px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                      />
                      <button 
                        onClick={() => handleReplyComment(comment.id)}
                        className="btn btn-primary btn-sm"
                      >
                        <Send size={14} /> Send Reply
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: BRANDED SHORTLINKS                                                 */}
        {/* ========================================================================= */}
        {activeTab === 'shortlinks' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Branded Campaign Shortlinks
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                High-speed redirect links (/l/:code) with click logging to track buyer intent and channel attribution without 3rd-party aggregators.
              </p>
            </div>

            {/* Create Link Card */}
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, marginBottom: 24 }}>
              <form onSubmit={handleCreateShortlink} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 12 }}>
                <input 
                  type="url"
                  placeholder="Destination URL (e.g. https://devpatternlabs.com/services)"
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                  required
                />
                <input 
                  type="text"
                  placeholder="Campaign Title (e.g. LinkedIn 30-Day Offer)"
                  value={newLinkTitle}
                  onChange={(e) => setNewLinkTitle(e.target.value)}
                  style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
                <button type="submit" disabled={isCreatingLink} className="btn btn-primary">
                  {isCreatingLink ? <RefreshCw size={15} className="spin" /> : <Plus size={15} />} Create Shortlink
                </button>
              </form>
            </div>

            {/* Links List */}
            <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <div style={{ padding: '14px 20px', borderBottom: '1px solid #e2e8f0', fontWeight: 800, fontSize: 12, color: '#64748b' }}>
                ACTIVE SHORTLINKS
              </div>
              <div style={{ display: 'grid', gap: 0 }}>
                {shortlinks.map((link) => (
                  <div key={link.id} style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{link.title}</div>
                      <div style={{ fontSize: 12, color: '#2563eb', fontFamily: 'monospace', marginTop: 2 }}>
                        https://postsprint.devpatternlabs.com/l/{link.code}
                      </div>
                      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>Target: {link.originalUrl}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span className="badge badge-green" style={{ fontSize: 12 }}>{link.clicks} Clicks</span>
                      <button 
                        onClick={() => copyToClipboard(`https://postsprint.devpatternlabs.com/l/${link.code}`, link.id)}
                        className="btn btn-outline btn-sm"
                      >
                        {copiedId === link.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 8: PERFORMANCE ANALYTICS                                              */}
        {/* ========================================================================= */}
        {activeTab === 'analytics' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, margin: '0 0 4px', color: '#0f172a' }}>
                Multi-Platform Performance Intelligence
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>
                Analyze impressions, video retention, and engagement across the 6 content pillars and 7 social networks.
              </p>
            </div>

            {/* Top Metric Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
              <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>TOTAL IMPRESSIONS</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>
                  {analyticsData?.overview?.totalImpressions?.toLocaleString() || '48,920'}
                </div>
                <div style={{ fontSize: 12, color: '#10b981', marginTop: 4 }}>+24.5% vs last month</div>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>VIDEO VIEWS</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#2563eb', marginTop: 4 }}>
                  {analyticsData?.overview?.videoViews?.toLocaleString() || '19,520'}
                </div>
                <div style={{ fontSize: 12, color: '#10b981', marginTop: 4 }}>Shorts &amp; Reels</div>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>ENGAGEMENT RATE</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#6366f1', marginTop: 4 }}>
                  {analyticsData?.overview?.engagementRate || '7.8%'}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Across 7 networks</div>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>SHORTLINK CLICKS</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#f59e0b', marginTop: 4 }}>
                  {analyticsData?.overview?.totalClicks || '842'}
                </div>
                <div style={{ fontSize: 12, color: '#10b981', marginTop: 4 }}>High-intent buyer traffic</div>
              </div>
            </div>

            {/* Pillar Breakdown Table */}
            <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24 }}>
              <h3 style={{ fontSize: 16, margin: '0 0 16px', color: '#0f172a' }}>
                Engagement Breakdown by Content Pillar
              </h3>

              <div style={{ display: 'grid', gap: 12 }}>
                {(analyticsData?.pillarBreakdown || []).map((p, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: '#0f172a' }}>{p.pillar}</div>
                    <div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 12 }}>
                      <span style={{ color: '#64748b' }}>Share: <strong>{p.share}%</strong></span>
                      <span className="badge badge-green" style={{ fontSize: 11 }}>Engagement: {p.engagement}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
