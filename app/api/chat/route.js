import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function getGeminiKey() {
  return (process.env.GEMINI_API_KEY || '').trim();
}

// Resilient Gemini JSON caller using X-goog-api-key header with model fallback
async function callGeminiJson(prompt) {
  const apiKey = getGeminiKey();
  if (!apiKey) return null;

  const models = ['gemini-2.5-flash', 'gemini-flash-latest'];
  for (const model of models) {
    try {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const res = await fetch(geminiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });

      if (res.ok) {
        const aiData = await res.json();
        const textResponse = aiData.candidates?.[0]?.content?.parts?.[0]?.text;
        if (textResponse) {
          const cleaned = textResponse.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
          return { parsed: JSON.parse(cleaned), model };
        }
      }
    } catch (err) {
      console.warn(`[Gemini ${model} Fallback]`, err.message);
    }
  }
  return null;
}

// 6 Core Content Pillars from Technical PRD Section 5.4:
// 1. Educational (8)
// 2. Industry insights (5)
// 3. Product and service awareness (6)
// 4. Trust and credibility (4)
// 5. Engagement (4)
// 6. Conversion (3)
// Total = 30 concepts
const PILLARS_CONFIG = [
  { name: 'Educational', tag: 'edu', count: 8, color: '#10b981' },
  { name: 'Industry insights', tag: 'industry', count: 5, color: '#6366f1' },
  { name: 'Product and service awareness', tag: 'awareness', count: 6, color: '#2563eb' },
  { name: 'Trust and credibility', tag: 'trust', count: 4, color: '#f59e0b' },
  { name: 'Engagement', tag: 'engagement', count: 4, color: '#ec4899' },
  { name: 'Conversion', tag: 'conversion', count: 3, color: '#ef4444' }
];

// PRD Section 12 Subscription Plan Limits
const PLAN_LIMITS = {
  free: {
    id: 'free',
    name: 'Free',
    price: '$0/mo',
    workspaces: 1,
    socialAccounts: 1,
    ideasPerMonth: 10,
    calendarDaysIncluded: 10,
    scriptsPerMonth: 5,
    scheduledPosts: 5,
    teamMembers: 1,
    analyticsDays: 7,
    cadenceNote: '10 strategic concepts/month (every 3rd day across all 6 pillars)'
  },
  starter: {
    id: 'starter',
    name: 'Starter',
    price: '$19/mo',
    workspaces: 1,
    socialAccounts: 3,
    ideasPerMonth: 30,
    calendarDaysIncluded: 30,
    scriptsPerMonth: 20,
    scheduledPosts: 30,
    teamMembers: 1,
    analyticsDays: 30,
    cadenceNote: 'Full 30-day daily content calendar across all 6 pillars'
  },
  professional: {
    id: 'professional',
    name: 'Professional',
    price: '$49/mo',
    workspaces: 3,
    socialAccounts: 10,
    ideasPerMonth: 150,
    calendarDaysIncluded: 30,
    scriptsPerMonth: 100,
    scheduledPosts: 150,
    teamMembers: 3,
    analyticsDays: 90,
    cadenceNote: 'Full 30-day calendar + multi-platform variations (up to 150 ideas/mo)'
  },
  agency: {
    id: 'agency',
    name: 'Agency',
    price: '$99/mo',
    workspaces: 10,
    socialAccounts: 30,
    ideasPerMonth: 500,
    calendarDaysIncluded: 30,
    scriptsPerMonth: 300,
    scheduledPosts: 500,
    teamMembers: 10,
    analyticsDays: 180,
    cadenceNote: 'Unlimited client 30-day calendars + white-label export (up to 500 ideas/mo)'
  }
};

function getPlanConfig(planKey = 'starter') {
  const normalized = String(planKey || 'starter').toLowerCase().trim();
  if (normalized === 'creator_pro') return PLAN_LIMITS.professional;
  if (normalized === 'agency_scale') return PLAN_LIMITS.agency;
  return PLAN_LIMITS[normalized] || PLAN_LIMITS.starter;
}

// SSRF-safe public website metadata crawl (PRD Section 13.2)
async function crawlWebsiteMetadata(rawUrl) {
  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    const host = parsed.hostname.toLowerCase();
    // Block localhost, private IPs, and cloud metadata endpoints
    if (
      host === 'localhost' ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254' ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host) ||
      host.endsWith('.local')
    ) {
      return null;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(parsed.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'PostSprintAI-Bot/1.0 (+https://postsprintai.devpatternlabs.com)' }
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const html = (await res.text()).slice(0, 120000);
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const strip = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    return {
      title: strip(titleMatch?.[1]),
      description: strip(descMatch?.[1]),
      h1: strip(h1Match?.[1])
    };
  } catch (e) {
    return null;
  }
}

// Fallback business intelligence extraction
function generateBusinessProfile(url = 'https://devpatternlabs.com', brandSummary = '', crawledMeta = null) {
  let hostname = 'devpatternlabs.com';
  try {
    hostname = new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
  } catch (e) {
    hostname = url.replace(/https?:\/\//i, '').split('/')[0] || 'Brand';
  }

  const baseName = hostname.split('.')[0];
  const fallbackName = baseName ? (baseName.charAt(0).toUpperCase() + baseName.slice(1)) : 'DevPatternLabs';
  const brandName = crawledMeta?.title
    ? crawledMeta.title.split(/[|\-–—]/)[0].trim().slice(0, 48)
    : (fallbackName === 'Devpatternlabs' ? 'Dev Pattern Labs' : fallbackName);

  const detectedDesc = crawledMeta?.description || crawledMeta?.h1 || '';

  return {
    business_name: brandName,
    industry: 'Software Engineering & AI Social SaaS',
    products_or_services: [
      'Full-Stack Cloud & Web Solutions',
      'AI Social Automation Systems',
      'Custom Multi-Tenant SaaS Development',
      'Digital Workflow Engineering'
    ],
    target_audience: [
      'Small Business Owners',
      'Digital Marketing Agencies',
      'Content Creators & SMMs',
      'B2B Founders & Marketing Teams'
    ],
    brand_tone: 'Authoritative, Practical, Strategic, Visionary',
    core_value_proposition: detectedDesc || brandSummary || 'Helping modern businesses turn online ideas and code into consistent social client momentum.',
    crawled_live: Boolean(crawledMeta),
    suggested_content_pillars: PILLARS_CONFIG.map(p => p.name),
    source_urls: [
      `https://${hostname}`,
      `https://${hostname}/about`,
      `https://${hostname}/services`,
      `https://${hostname}/case-studies`
    ]
  };
}

// Generate exactly 30 structured concepts adhering strictly to PRD Section 5.4 distribution
function generate30DayStrategy(profile) {
  const brand = profile.business_name || 'Your Brand';
  const concepts = [];

  const rawPillarDistributions = [
    // 8 Educational
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'The #1 Workflow Mistake Costing Brands 10+ Hours Every Week',
      angle: 'Highlight inefficient manual social scheduling and show the automated batch pipeline.',
      hook: `If your team spends more than 2 hours a day manually formatting social posts, stop scrolling...`,
      formats: ['Reel/Shorts', 'Carousel', 'Post'],
      platforms: ['Instagram', 'LinkedIn', 'YouTube', 'TikTok'],
      cta: 'Save this post and share it with your content manager.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'How to Turn 1 Core Business Asset into 7 Platform-Specific Formats',
      angle: 'Explain multi-platform content distribution principles without reposting identical raw files.',
      hook: `Never cross-post the exact same caption to LinkedIn and TikTok. Here is why...`,
      formats: ['Carousel', 'Reel/Shorts'],
      platforms: ['LinkedIn', 'Instagram', 'X'],
      cta: 'Check the carousel breakdown for the full aspect ratio guide.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'The 3-Second Hook Rule for Short-Form Video in 2026',
      angle: 'Teach how visual pattern interrupts and high-contrast text hooks capture high retention.',
      hook: `90% of viewers scroll away in the first 1.8 seconds. Here are 3 opening hooks that fix that...`,
      formats: ['Reel/Shorts', 'Video'],
      platforms: ['YouTube', 'Instagram', 'TikTok'],
      cta: 'Comment "HOOKS" for our swipe file of 50 proven opening angles.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'Why Official APIs Outperform Scraping Tools Every Single Time',
      angle: 'Educate founders on account safety, token exchange, and permanent webhook reliability.',
      hook: `Is your scheduling software risking your Instagram or LinkedIn account?`,
      formats: ['Post', 'Thread'],
      platforms: ['LinkedIn', 'X', 'Facebook'],
      cta: 'Follow for daily engineering insights on official API infrastructure.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'Understanding Social Algorithms: Views vs. Real Qualified Inquiries',
      angle: 'Shift audience mindset from vanity metric chasing to strategic buyer intent content.',
      hook: `A post with 1,200 views can generate $25,000 in pipeline while a 1M view meme generates $0.`,
      formats: ['Carousel', 'Post'],
      platforms: ['LinkedIn', 'Instagram', 'X'],
      cta: 'Bookmark this framework before writing your next campaign.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'Step-by-Step Breakdown of a High-Converting Social Bio',
      angle: 'Audit the structure of high-converting profile headers: Who, What, Proof, CTA.',
      hook: `Your social media bio is losing you clients if it does not answer these two questions...`,
      formats: ['Reel/Shorts', 'Carousel'],
      platforms: ['Instagram', 'TikTok', 'Pinterest'],
      cta: 'Update your bio today using this 4-line formula.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'The 60-Second Framework to Script Any Educational Video',
      angle: 'Break down Hook -> The Problem -> The 3 Core Steps -> Clear Call to Action.',
      hook: `Writing a 60-second video script doesn't take 3 hours. Watch this template...`,
      formats: ['Reel/Shorts', 'Video'],
      platforms: ['YouTube', 'Instagram', 'TikTok'],
      cta: 'Use this exact script outline for your next reel.'
    },
    {
      pillar: 'Educational',
      tag: 'edu',
      color: '#10b981',
      title: 'How Strategic Shortlinks Reveal Where Your Real Revenue Comes From',
      angle: 'Teach how branded shortlinks isolate clicks by channel, device, and campaign.',
      hook: `Stop relying on default link aggregators. Here is how direct tracking transforms ROI...`,
      formats: ['Post', 'Carousel'],
      platforms: ['LinkedIn', 'X', 'Facebook'],
      cta: 'Test your own branded shortlink in the PostSprint AI dashboard.'
    },

    // 5 Industry insights
    {
      pillar: 'Industry insights',
      tag: 'industry',
      color: '#6366f1',
      title: 'The 2026 Shift: Why Video-First Social Requires Scene-by-Scene Direction',
      angle: 'Analyze how social algorithms prioritize retention curves and multi-scene pacing.',
      hook: `The era of monotonous talking-head videos is officially over. Here is the data...`,
      formats: ['Reel/Shorts', 'Video'],
      platforms: ['YouTube', 'LinkedIn', 'Instagram'],
      cta: 'Read the full research summary on our engineering journal.'
    },
    {
      pillar: 'Industry insights',
      tag: 'industry',
      color: '#6366f1',
      title: 'Meta & Google API Policy Changes Every Marketer Must Know',
      angle: 'Explain recent developer updates regarding Graph API v21 and YouTube upload quotas.',
      hook: `Big platform changes are rolling out for social media publishers this quarter...`,
      formats: ['Post', 'Thread'],
      platforms: ['LinkedIn', 'X'],
      cta: 'Subscribe to our developer dispatch for weekly technical updates.'
    },
    {
      pillar: 'Industry insights',
      tag: 'industry',
      color: '#6366f1',
      title: 'Agency Growth Benchmarks: How Top 1% Agencies Manage 50+ Client Brands',
      angle: 'Provide data on client retention, workspace data isolation, and team approval hierarchies.',
      hook: `How are 5-person agencies managing 50 client social accounts without burning out?`,
      formats: ['Carousel', 'Post'],
      platforms: ['LinkedIn', 'Facebook'],
      cta: 'Share your thoughts in the comments — what is your biggest agency bottleneck?'
    },
    {
      pillar: 'Industry insights',
      tag: 'industry',
      color: '#6366f1',
      title: 'The Future of AI in Social: Concept Planning vs. Script Generation',
      angle: 'Explain why human approval and concept curation beat unedited AI spam every time.',
      hook: `Generic AI content is flooding feeds. Here is why strategic concept planning wins...`,
      formats: ['Post', 'Reel/Shorts'],
      platforms: ['LinkedIn', 'YouTube', 'Instagram'],
      cta: 'Drop your opinion below: Do you prefer AI assisting or fully autonomous posting?'
    },
    {
      pillar: 'Industry insights',
      tag: 'industry',
      color: '#6366f1',
      title: 'Cross-Platform Retention Metrics: YouTube Shorts vs. TikTok vs. Reels',
      angle: 'Compare user behaviors and conversion friction across the major short-form networks.',
      hook: `We analyzed 500,000 views across Shorts, TikTok, and Reels. The findings surprised us...`,
      formats: ['Carousel', 'Video'],
      platforms: ['YouTube', 'Instagram', 'TikTok'],
      cta: 'Save this comparison table for your next media planning session.'
    },

    // 6 Product and service awareness
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: `How ${brand} Understands Your Business Directly from Your Website`,
      angle: 'Showcase how our AI scans authorized domains to extract true value propositions and audience personas.',
      hook: `What if your social planner actually understood your core product offerings automatically?`,
      formats: ['Reel/Shorts', 'Video'],
      platforms: ['Instagram', 'YouTube', 'LinkedIn', 'Facebook'],
      cta: 'Experience a live scan on our platform today.'
    },
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: 'Inside the AI Script Studio: From Idea to Scene-by-Scene Video Outline',
      angle: 'Walkthrough of the 3-panel Script Studio: concepts, scene breakdowns, and voiceover timing.',
      hook: `Turn any raw business concept into a production-ready video script in 30 seconds...`,
      formats: ['Video', 'Carousel'],
      platforms: ['YouTube', 'LinkedIn', 'Instagram', 'TikTok'],
      cta: 'Try the AI Script Studio inside PostSprint AI.'
    },
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: '7 Platforms, One Unified Dashboard: Instagram, FB, LinkedIn, YT, TikTok, Pinterest & X',
      angle: 'Showcase the unified 7-platform publisher with native approval status and zero duplicate publishing.',
      hook: `Tired of switching between 7 different social apps every morning? Here is the fix...`,
      formats: ['Carousel', 'Reel/Shorts'],
      platforms: ['Instagram', 'Facebook', 'LinkedIn', 'Pinterest', 'X'],
      cta: 'Connect all 7 channels with official zero-risk developer APIs.'
    },
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: 'Human-in-the-Loop: Why Approval Workflows Protect Brand Reputation',
      angle: 'Demonstrate our role-based approval engine: Draft -> Pending Approval -> Approved -> Scheduled.',
      hook: `Never let an unreviewed post go live. Here is how our team approval workflow operates...`,
      formats: ['Post', 'Carousel'],
      platforms: ['LinkedIn', 'Facebook', 'X'],
      cta: 'Invite your clients to review content directly in their isolated workspace.'
    },
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: 'Centralized Multi-Platform Inbox: Never Miss a High-Intent Customer Comment',
      angle: 'Show how incoming comments and customer inquiries flow into one real-time response studio.',
      hook: `Every unanswered comment is a lost sale. Streamline your community management in one tab...`,
      formats: ['Reel/Shorts', 'Post'],
      platforms: ['Instagram', 'Facebook', 'YouTube', 'TikTok'],
      cta: 'See how unified inbox management keeps your response times under 5 minutes.'
    },
    {
      pillar: 'Product and service awareness',
      tag: 'awareness',
      color: '#2563eb',
      title: 'White-Label Client Presentation & PDF Export for Agencies',
      angle: 'Demonstrate how agencies export 30-day content roadmaps into executive printable presentations.',
      hook: `Deliver breathtaking 30-day content strategies that impress your enterprise clients on day 1...`,
      formats: ['Carousel', 'Post'],
      platforms: ['LinkedIn', 'Facebook'],
      cta: 'Export your first client content calendar with one click today.'
    },

    // 4 Trust and credibility
    {
      pillar: 'Trust and credibility',
      tag: 'trust',
      color: '#f59e0b',
      title: 'Client Case Study: Scaling Inbound Pipeline with a Consistent 30-Day Calendar',
      angle: 'Detail real business results achieved through disciplined, pillar-based content publishing.',
      hook: `Here is the exact framework that helped one B2B founder generate 45 qualified inbound leads in 30 days...`,
      formats: ['Carousel', 'Post', 'Video'],
      platforms: ['LinkedIn', 'Instagram', 'Facebook'],
      cta: 'Read the full verified breakdown in our case study library.'
    },
    {
      pillar: 'Trust and credibility',
      tag: 'trust',
      color: '#f59e0b',
      title: 'Security First: Workspace Isolation & Zero Password Sharing Policy',
      angle: 'Highlight OAuth 2.0 encrypted token architecture and multi-tenant database isolation.',
      hook: `Why you should NEVER give your social media passwords to an agency or tool...`,
      formats: ['Post', 'Carousel'],
      platforms: ['LinkedIn', 'X'],
      cta: 'Learn more about our enterprise security architecture at Dev Pattern Labs.'
    },
    {
      pillar: 'Trust and credibility',
      tag: 'trust',
      color: '#f59e0b',
      title: 'Behind the Scenes: How We Built the 7-Platform Integration Engine',
      angle: 'Developer story detailing resilience, token refresh algorithms, and zero-downtime architecture.',
      hook: `A peek behind the engineering curtain: building a fault-tolerant multi-social publishing engine...`,
      formats: ['Video', 'Post'],
      platforms: ['LinkedIn', 'YouTube', 'X'],
      cta: 'Follow our engineering journey at devpatternlabs.com.'
    },
    {
      pillar: 'Trust and credibility',
      tag: 'trust',
      color: '#f59e0b',
      title: 'Client Testimonial: "PostSprint AI Cut Our Monthly Content Planning from 20 Hours to 2"',
      angle: 'Share authentic client quote, before/after metrics, and verified workflow acceleration.',
      hook: `"We used to spend every Sunday night stressing about what to post on Monday morning..."`,
      formats: ['Carousel', 'Reel/Shorts'],
      platforms: ['Instagram', 'LinkedIn', 'Facebook'],
      cta: 'See what other founders and creators are saying in our community.'
    },

    // 4 Engagement
    {
      pillar: 'Engagement',
      tag: 'engagement',
      color: '#ec4899',
      title: 'Poll: Which Social Platform Drives the Highest ROI for Your Business?',
      angle: 'Drive high-volume community comments and debate across target business audiences.',
      hook: `Real talk: If you had to delete every social platform except ONE for your business, which one stays?`,
      formats: ['Post', 'Reel/Shorts'],
      platforms: ['LinkedIn', 'Instagram', 'TikTok', 'X'],
      cta: 'Drop your vote below: Instagram, LinkedIn, YouTube, or TikTok?'
    },
    {
      pillar: 'Engagement',
      tag: 'engagement',
      color: '#ec4899',
      title: 'The Great Content Debate: Quantity vs. High-Production Quality in 2026',
      angle: 'Spark authentic dialogue regarding posting frequency vs polished creative.',
      hook: `Is posting 3x daily still effective, or is 2 high-value posts per week the winning play?`,
      formats: ['Carousel', 'Post'],
      platforms: ['LinkedIn', 'X', 'Threads'],
      cta: 'Share your posting frequency experience in the replies!'
    },
    {
      pillar: 'Engagement',
      tag: 'engagement',
      color: '#ec4899',
      title: 'Ask Me Anything: Social Media Architecture, Automation & Growth',
      angle: 'Offer direct founder / strategist responses to community questions for 24 hours.',
      hook: `Drop your toughest social media bottleneck in the comments. Our team is answering every question today...`,
      formats: ['Reel/Shorts', 'Post'],
      platforms: ['Instagram', 'LinkedIn', 'YouTube'],
      cta: 'Ask away below — no question is too basic!'
    },
    {
      pillar: 'Engagement',
      tag: 'engagement',
      color: '#ec4899',
      title: 'Spot the Difference: Bad Hook vs. High-Retention Hook',
      angle: 'Interactive visual quiz where audience guesses which script hook outperformed by 400%.',
      hook: `Two videos. Same information. One got 800 views, the other got 85,000. Can you spot why?`,
      formats: ['Carousel', 'Reel/Shorts'],
      platforms: ['Instagram', 'TikTok', 'YouTube'],
      cta: 'Comment your answer before checking the solution on slide 4!'
    },

    // 3 Conversion
    {
      pillar: 'Conversion',
      tag: 'conversion',
      color: '#ef4444',
      title: 'Transform Your Website into 30 Days of Strategic Social Content Today',
      angle: 'Direct invitation to experience the AI Business Intelligence scan and Script Studio.',
      hook: `Ready to stop staring at a blank screen and launch a 30-day content pipeline?`,
      formats: ['Reel/Shorts', 'Post', 'Carousel'],
      platforms: ['Instagram', 'LinkedIn', 'Facebook', 'X'],
      cta: 'Click the link in bio to scan your domain and claim your 30-day roadmap free.'
    },
    {
      pillar: 'Conversion',
      tag: 'conversion',
      color: '#ef4444',
      title: 'Agency Scale: Onboard Unlimited Clients with Isolated Multi-Tenant Workspaces',
      angle: 'Target agency owners ready to streamline team approvals and multi-platform publishing.',
      hook: `If you run a digital marketing agency, your content delivery workflow is about to get 10x faster...`,
      formats: ['Carousel', 'Post'],
      platforms: ['LinkedIn', 'Facebook'],
      cta: 'Book a 15-minute engineering walkthrough or start your free agency trial today.'
    },
    {
      pillar: 'Conversion',
      tag: 'conversion',
      color: '#ef4444',
      title: 'Final Day of the Month: Review, Iterate, and Launch Your Next 30-Day Sprint',
      angle: 'End-of-month conversion push encouraging creators to lock in their upcoming campaign.',
      hook: `Don't start next month without a plan. Here is how to lock in your next 30 days in 45 minutes...`,
      formats: ['Post', 'Reel/Shorts'],
      platforms: ['LinkedIn', 'Instagram', 'YouTube', 'Facebook'],
      cta: 'Launch your workspace now at postsprintai.devpatternlabs.com.'
    }
  ];

  // Map into strict 30 concepts with consecutive day numbers
  for (let i = 0; i < rawPillarDistributions.length; i++) {
    const item = rawPillarDistributions[i];
    const day = i + 1;
    concepts.push({
      id: `concept_day_${day}`,
      day,
      pillar: item.pillar,
      pillar_tag: item.tag,
      pillar_color: item.color,
      topic_title: item.title,
      strategic_angle: item.angle,
      hook_direction: item.hook,
      recommended_formats: item.formats,
      target_platforms: item.platforms,
      cta_direction: item.cta,
      source_urls: profile.source_urls || [`https://${brand.toLowerCase().replace(/\s+/g, '')}.com`],
      status: day <= 3 ? 'approved' : 'draft'
    });
  }

  return {
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear(),
    strategy_overview: `Strategic 30-day concept distribution across 6 content pillars for ${brand}. Designed to build authority, drive organic engagement, and convert attention into qualified pipeline.`,
    pillars: PILLARS_CONFIG,
    concepts
  };
}

// Generate platform-specific scene-by-scene script from a concept (PRD 5.5)
function generateScriptForConcept(concept, platform = 'Instagram', format = 'Reel/Shorts') {
  const isVideo = format.toLowerCase().includes('video') || format.toLowerCase().includes('reel') || format.toLowerCase().includes('shorts');
  const isCarousel = format.toLowerCase().includes('carousel');

  const hook = concept.hook_direction || `Stop scrolling if you want to scale your business with consistent social strategy...`;
  const title = concept.topic_title || 'Strategic Social Content Concept';
  const cta = concept.cta_direction || 'Follow for more actionable strategies.';

  let scenes = [];
  if (isVideo) {
    scenes = [
      {
        scene_number: 1,
        duration_seconds: 4,
        visual_direction: 'Direct-to-camera hook shot. Fast zoom-in with high-contrast text overlay on screen.',
        voiceover_text: hook,
        on_screen_text: title.toUpperCase()
      },
      {
        scene_number: 2,
        duration_seconds: 12,
        visual_direction: 'B-roll transition: Split screen showing the struggle or bottleneck. Visual graphics highlight problem area.',
        voiceover_text: `Here is the challenge: ${concept.strategic_angle}. Most people get stuck because they lack a disciplined system.`,
        on_screen_text: 'THE BOTTLENECK'
      },
      {
        scene_number: 3,
        duration_seconds: 18,
        visual_direction: 'Screen recording walkthrough or crisp product demonstration showing the step-by-step resolution.',
        voiceover_text: `Step one: Audit what already works. Step two: Batch your concepts into clear content pillars. Step three: Automate your multi-platform distribution.`,
        on_screen_text: '3-STEP FRAMEWORK'
      },
      {
        scene_number: 4,
        duration_seconds: 6,
        visual_direction: 'Return to speaker with dynamic lower-third graphic showing account handle and clear arrow pointing down.',
        voiceover_text: cta,
        on_screen_text: cta.toUpperCase()
      }
    ];
  } else if (isCarousel) {
    scenes = [
      {
        scene_number: 1,
        duration_seconds: 0,
        visual_direction: 'Cover Slide: Bold typography on clean brand background with subtle brand logo in top corner.',
        voiceover_text: hook,
        on_screen_text: `SLIDE 1: ${title}`
      },
      {
        scene_number: 2,
        duration_seconds: 0,
        visual_direction: 'Slide 2: Visual diagram breaking down the problem vs the optimal solution.',
        voiceover_text: concept.strategic_angle,
        on_screen_text: 'SLIDE 2: THE CORE PRINCIPLE'
      },
      {
        scene_number: 3,
        duration_seconds: 0,
        visual_direction: 'Slide 3: Actionable checklist or 3 practical bullet points that the audience can implement today.',
        voiceover_text: 'Key execution steps: Plan in advance, respect platform nuances, and verify official API delivery.',
        on_screen_text: 'SLIDE 3: ACTION CHECKLIST'
      },
      {
        scene_number: 4,
        duration_seconds: 0,
        visual_direction: 'Final Slide: Save & Share prompt with brand mark and clear next step.',
        voiceover_text: cta,
        on_screen_text: `SLIDE 4: ${cta}`
      }
    ];
  } else {
    scenes = [
      {
        scene_number: 1,
        duration_seconds: 0,
        visual_direction: 'Single high-impact visual: Professional graphic or workspace photo.',
        voiceover_text: hook,
        on_screen_text: title
      }
    ];
  }

  const hashtags = [
    '#SocialMediaStrategy',
    `#${concept.pillar.replace(/\s+/g, '')}`,
    '#ContentMarketing',
    '#AgencyGrowth',
    '#DPLSocialAI'
  ];

  const caption = `${hook}\n\n${concept.strategic_angle}\n\nHere is how to execute:\n1. Focus on clear concept intent before writing scripts.\n2. Leverage official platform APIs for high-trust delivery.\n3. Turn real audience attention into measurable pipeline.\n\n👇 ${cta}\n\n${hashtags.join(' ')}`;

  return {
    concept_id: concept.id,
    platform,
    format,
    hook,
    scenes,
    caption,
    cta,
    hashtags,
    media_direction: isVideo ? 'Dynamic 9:16 vertical video with crisp mic audio, punchy b-roll cutaways, and closed captions.' : 'High-resolution 1:1 or 4:5 carousel slides using branded typography (#173b70 and #2563eb).',
    audio_format: isVideo ? 'Trending ambient lo-fi beat + clean vocal mix (-6dB)' : 'N/A (Visual Post)'
  };
}

// Map concepts onto calendar dates and apply subscription plan entitlements (PRD Section 12)
function applyPlanToStrategy(basePlan, subscriptionPlanKey = 'starter', targetMonth = null, targetYear = null) {
  const planConfig = getPlanConfig(subscriptionPlanKey);
  const now = new Date();
  const year = Number(targetYear) || now.getFullYear();
  const monthIndex = targetMonth ? Math.max(0, Math.min(11, Number(targetMonth) - 1)) : now.getMonth();
  const monthName = new Date(year, monthIndex, 1).toLocaleString('en-US', { month: 'long' });
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const allConcepts = Array.isArray(basePlan?.concepts) ? basePlan.concepts : [];
  let selectedConcepts = [];

  if (planConfig.id === 'free') {
    // Free Plan: 10 AI ideas/month balanced across all 6 pillars & spaced evenly on the monthly calendar
    const freeIndices = [0, 1, 8, 9, 13, 14, 19, 23, 24, 27]; // 2 Edu, 2 Industry, 2 Awareness, 1 Trust, 2 Engagement, 1 Conversion
    const freeDays = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28];
    selectedConcepts = freeIndices.map((idx, pos) => {
      const src = allConcepts[idx] || allConcepts[pos % allConcepts.length];
      const calDay = Math.min(freeDays[pos], daysInMonth);
      const isoDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(calDay).padStart(2, '0')}`;
      return {
        ...src,
        id: `concept_day_${calDay}`,
        day: calDay,
        scheduled_date: isoDate,
        target_platforms: [src.target_platforms?.[0] || 'Instagram'] // Free plan: 1 connected account
      };
    });
  } else {
    // Starter / Professional / Agency: Full 30-day calendar (capped to daysInMonth or 30)
    const totalDays = Math.min(30, allConcepts.length);
    selectedConcepts = allConcepts.slice(0, totalDays).map((c, idx) => {
      const calDay = Math.min(idx + 1, daysInMonth);
      const isoDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(calDay).padStart(2, '0')}`;
      return {
        ...c,
        day: calDay,
        scheduled_date: isoDate,
        target_platforms: planConfig.id === 'starter'
          ? (c.target_platforms || ['Instagram', 'Facebook', 'LinkedIn']).slice(0, 3)
          : c.target_platforms
      };
    });
  }

  // Recompute pillar counts dynamically for the active plan
  const pillarCounts = PILLARS_CONFIG.map(p => ({
    ...p,
    count: selectedConcepts.filter(c => c.pillar === p.name).length
  }));

  return {
    ...basePlan,
    month: monthName,
    monthNumber: monthIndex + 1,
    year,
    daysInMonth,
    subscriptionPlan: planConfig,
    pillars: pillarCounts,
    concepts: selectedConcepts
  };
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const action = body.action || (body.url ? 'business_intelligence' : 'chat');

    // 1. Business Intelligence Extraction & Plan-Based 30-Day Content Calendar Strategy (PRD 5.3, 5.4 & 12)
    if (action === 'business_intelligence' || action === 'brand_audit' || action === 'crawl' || action === 'generate_calendar') {
      const url = body.url || body.websiteUrl || 'https://devpatternlabs.com';
      const brandSummary = body.brandSummary || '';
      const subscriptionPlan = body.subscriptionPlan || body.plan || 'starter';
      const targetMonth = body.month || null;
      const targetYear = body.year || null;

      const crawledMeta = await crawlWebsiteMetadata(url);
      const profile = generateBusinessProfile(url, brandSummary, crawledMeta);
      const rawPlan = generate30DayStrategy(profile);

      // If Gemini API Key is configured, attempt enriched AI strategy
      if (getGeminiKey()) {
        try {
          const prompt = `You are PostSprint AI, an elite SaaS social media strategist for Dev Pattern Labs.
Analyze this business website:
URL: ${url}
Detected Website Title: ${crawledMeta?.title || 'N/A'}
Detected Website Description: ${crawledMeta?.description || 'N/A'}
Summary: ${brandSummary}

Generate a business profile and a strategic 30-day concept plan across the 6 core pillars:
1. Educational (8 concepts)
2. Industry insights (5 concepts)
3. Product and service awareness (6 concepts)
4. Trust and credibility (4 concepts)
5. Engagement (4 concepts)
6. Conversion (3 concepts)
Total concepts: 30 (ideas/concepts only, NOT finished posts).

Return valid JSON ONLY with this schema:
{
  "businessProfile": {
    "business_name": "String",
    "industry": "String",
    "products_or_services": ["String"],
    "target_audience": ["String"],
    "brand_tone": "String",
    "core_value_proposition": "String",
    "suggested_content_pillars": ["Educational", "Industry insights", "Product and service awareness", "Trust and credibility", "Engagement", "Conversion"],
    "source_urls": ["${url}"]
  },
  "plan": {
    "month": "Current Month",
    "year": 2026,
    "strategy_overview": "String",
    "concepts": [
      {
        "id": "concept_day_1",
        "day": 1,
        "pillar": "Educational",
        "pillar_tag": "edu",
        "topic_title": "String",
        "strategic_angle": "String",
        "hook_direction": "String",
        "recommended_formats": ["Reel/Shorts", "Carousel"],
        "target_platforms": ["Instagram", "LinkedIn", "YouTube"],
        "cta_direction": "String"
      }
    ]
  }
}`;

          const aiResult = await callGeminiJson(prompt);
          const parsed = aiResult?.parsed;
          if (parsed?.businessProfile && parsed?.plan && Array.isArray(parsed.plan.concepts) && parsed.plan.concepts.length >= 7) {
            while (parsed.plan.concepts.length < 30) {
              const dayNum = parsed.plan.concepts.length + 1;
              parsed.plan.concepts.push(rawPlan.concepts[dayNum - 1]);
            }
            // Ensure pillar colors exist on Gemini concepts
            const normalizedConcepts = parsed.plan.concepts.slice(0, 30).map((c, idx) => {
              const fallbackConcept = rawPlan.concepts[idx] || {};
              const pillarMatch = PILLARS_CONFIG.find(p => p.name.toLowerCase() === String(c.pillar || '').toLowerCase()) || PILLARS_CONFIG[0];
              return {
                ...fallbackConcept,
                ...c,
                pillar: pillarMatch.name,
                pillar_tag: pillarMatch.tag,
                pillar_color: pillarMatch.color,
                status: idx < 3 ? 'approved' : 'draft'
              };
            });
            const finalPlan = applyPlanToStrategy(
              { ...parsed.plan, concepts: normalizedConcepts, pillars: PILLARS_CONFIG },
              subscriptionPlan,
              targetMonth,
              targetYear
            );
            return NextResponse.json({
              success: true,
              aiModelUsed: aiResult.model,
              businessProfile: { ...parsed.businessProfile, crawled_live: Boolean(crawledMeta) },
              plan: finalPlan
            });
          }
        } catch (aiErr) {
          console.warn('[Gemini AI Extraction Warning]', aiErr.message);
        }
      }

      const finalPlan = applyPlanToStrategy(rawPlan, subscriptionPlan, targetMonth, targetYear);
      return NextResponse.json({
        success: true,
        businessProfile: profile,
        plan: finalPlan
      });
    }

    // 2. AI Script Studio Generator (PRD 5.5)
    if (action === 'generate_script' || action === 'script_studio') {
      const concept = body.concept || {
        id: body.concept_id || 'concept_custom',
        topic_title: body.topic_title || 'Strategic Social Topic',
        strategic_angle: body.strategic_angle || 'Educate and convert target audience',
        hook_direction: body.hook_direction || 'Stop scrolling if you want to scale your social media presence...',
        pillar: body.pillar || 'Educational',
        cta_direction: body.cta_direction || 'Follow for more actionable frameworks.'
      };
      const platform = body.platform || 'Instagram';
      const format = body.format || 'Reel/Shorts';

      if (getGeminiKey()) {
        try {
          const scriptPrompt = `You are PostSprint AI Script Studio.
Convert this concept into a production-ready script for ${platform} (${format}):
Title: ${concept.topic_title}
Pillar: ${concept.pillar}
Strategic Angle: ${concept.strategic_angle}
Opening Hook Direction: ${concept.hook_direction}
CTA Direction: ${concept.cta_direction}

Return valid JSON ONLY:
{
  "hook": "Compelling 3-second opening hook",
  "scenes": [
    {
      "scene_number": 1,
      "duration_seconds": 4,
      "visual_direction": "Visual direction",
      "voiceover_text": "Spoken line",
      "on_screen_text": "ON SCREEN TEXT"
    }
  ],
  "caption": "Ready-to-publish platform caption with hashtags",
  "cta": "Call to action",
  "hashtags": ["#Tag1", "#Tag2", "#Tag3"],
  "media_direction": "Visual production summary",
  "audio_format": "Audio guidance"
}`;
          const aiResult = await callGeminiJson(scriptPrompt);
          if (aiResult?.parsed?.scenes && Array.isArray(aiResult.parsed.scenes)) {
            return NextResponse.json({
              success: true,
              aiModelUsed: aiResult.model,
              script: {
                concept_id: concept.id,
                platform,
                format,
                ...aiResult.parsed
              }
            });
          }
        } catch (err) {
          console.warn('[Gemini Script Studio Fallback]', err.message);
        }
      }

      const script = generateScriptForConcept(concept, platform, format);
      return NextResponse.json({
        success: true,
        script
      });
    }

    // Default chat responder
    return NextResponse.json({
      success: true,
      reply: "PostSprint AI by Dev Pattern Labs. Plan. Create. Schedule. Grow. Managing 7 official social platforms with plan-based 30-day concept generation and AI Script Studio.",
      modelUsed: "postsprint-ai-v2"
    });
  } catch (err) {
    console.error('[API Chat Route Error]', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
