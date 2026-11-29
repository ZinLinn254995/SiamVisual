import type { ProductItem } from '../types';
import { getTikTokShopProductUrl } from './tiktokLink';

function formatGrowthPct(rate: number): string {
  // Phase 0 live-verified percentage-point unit on /rank (e.g. 17.75 = +17.75%, -1.8 = -1.8%)
  const pct = Math.round(rate * 10) / 10;
  return `${pct > 0 ? '+' : ''}${pct}%`;
}

function describeMetricsPeriod(dateRange?: string): {
  label: string;
  days: number | null;
} {
  const raw = dateRange?.trim();
  if (!raw) {
    return {
      label: 'Historical Snapshot (period not specified)',
      days: null,
    };
  }
  if (raw === 'last7Day') {
    return {
      label: 'Last 7 Days (Kalodata Historical Snapshot)',
      days: 7,
    };
  }
  if (raw === 'last30Day') {
    return {
      label: 'Last 30 Days (Kalodata Historical Snapshot)',
      days: 30,
    };
  }
  return {
    label: `${raw} (Kalodata Historical Snapshot)`,
    days: null,
  };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function formatCleanText(value: string | undefined | null): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.replace(/\s+/g, ' ').trim();
  return trimmed ? trimmed : null;
}

function clipText(value: string | undefined | null, maxChars: number): string | null {
  const clean = formatCleanText(value);
  if (!clean) return null;
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(0, maxChars - 1)).trimEnd()}…`;
}

function clipList(items: string[] | undefined, maxItems: number, maxItemChars: number): string[] {
  if (!Array.isArray(items) || items.length === 0) return [];
  const out: string[] = [];
  for (const raw of items) {
    const clipped = clipText(raw, maxItemChars);
    if (clipped) out.push(clipped);
    if (out.length >= maxItems) break;
  }
  return out;
}

export interface IncludedDataInventory {
  hasSalesMetrics: boolean;
  hasDetails: boolean;
  hasSpecs: boolean;
  hasReviews: boolean;
  hasSavedAiAnalysis: boolean;
}

export function getIncludedDataInventory(product: ProductItem): IncludedDataInventory {
  const m = product.kalodataMetrics;
  const d = product.deepInsights;
  const hasSalesMetrics = Boolean(
    isFiniteNumber(m?.salesVolume7d) ||
      isFiniteNumber(m?.revenueThb7d) ||
      isFiniteNumber(m?.videoRevenueThb7d) ||
      isFiniteNumber(m?.liveRevenueThb7d)
  );
  const hasDetails = Boolean(d?.description && d.description.trim());
  const hasSpecs = Boolean(d?.highlights && d.highlights.length > 0);
  const hasReviews = Boolean(
    (d?.painPoints && d.painPoints.length > 0) ||
      (d?.usageScenarios && d.usageScenarios.length > 0)
  );
  const hasSavedAiAnalysis = Boolean(product.aiAnalysis);

  return {
    hasSalesMetrics,
    hasDetails,
    hasSpecs,
    hasReviews,
    hasSavedAiAnalysis,
  };
}

export function buildExternalAiChatPrompt(product: ProductItem): string {
  const m = product.kalodataMetrics;
  const d = product.deepInsights;
  const a = product.aiAnalysis;
  const inv = getIncludedDataInventory(product);

  const period = describeMetricsPeriod(m?.dateRange);
  const hasPrice = isFiniteNumber(product.priceThb);
  const hasCommissionRate = isFiniteNumber(product.commissionRate);
  const hasCommissionThb = isFiniteNumber(product.commissionThb);

  const hasSalesVol = isFiniteNumber(m?.salesVolume7d);
  const hasRev = isFiniteNumber(m?.revenueThb7d);
  const hasVideoRev = isFiniteNumber(m?.videoRevenueThb7d);
  const hasLiveRev = isFiniteNumber(m?.liveRevenueThb7d);
  const hasGrowth = isFiniteNumber(m?.revenueGrowthRate);
  const hasCreators = isFiniteNumber(m?.creatorCount);
  const hasRating = isFiniteNumber(m?.rating);
  const hasReviewCount = isFiniteNumber(m?.reviewCount);

  const videoRevSharePct =
    hasRev && hasVideoRev && (m!.revenueThb7d ?? 0) > 0
      ? Math.round((m!.videoRevenueThb7d! / m!.revenueThb7d!) * 1000) / 10
      : null;
  const liveRevSharePct =
    hasRev && hasLiveRev && (m!.revenueThb7d ?? 0) > 0
      ? Math.round((m!.liveRevenueThb7d! / m!.revenueThb7d!) * 1000) / 10
      : null;
  const avgDailySales =
    hasSalesVol && period.days !== null
      ? Math.round((m!.salesVolume7d! / period.days) * 10) / 10
      : null;

  const unitsFor1k =
    hasCommissionThb && product.commissionThb! > 0
      ? Math.ceil(1000 / product.commissionThb!)
      : null;
  const unitsFor10k =
    hasCommissionThb && product.commissionThb! > 0
      ? Math.ceil(10000 / product.commissionThb!)
      : null;

  const resolvedProductUrl = getTikTokShopProductUrl(product);

  const cleanAiNameEn = formatCleanText(a?.cleanName?.en);
  const cleanAiNameMy = formatCleanText(a?.cleanName?.my);
  const clearTitleEn = formatCleanText(product.clearTitle?.en);
  const clearTitleMy = formatCleanText(product.clearTitle?.my);
  const thaiTitleClean = product.thaiTitle.trim();

  const hasDistinctClearTitle =
    Boolean(product.aiEnriched) &&
    ((clearTitleEn !== null && clearTitleEn !== thaiTitleClean) ||
      (clearTitleMy !== null && clearTitleMy !== thaiTitleClean));

  let actualProductTypeLine = '[Infer carefully only from the Verified Listing Title and Specs below]';
  if (cleanAiNameEn || cleanAiNameMy) {
    actualProductTypeLine = `${[cleanAiNameEn, cleanAiNameMy].filter(Boolean).join(' / ')} (SiamVisual AI-interpreted — verify against seller PDP)`;
  } else if (hasDistinctClearTitle) {
    actualProductTypeLine = `${[clearTitleEn, clearTitleMy].filter(Boolean).join(' / ')} (SiamVisual AI-interpreted from title — verify against seller PDP)`;
  }

  const clippedDesc = inv.hasDetails ? clipText(d?.description, 240) : null;
  const clippedHighlights = clipList(d?.highlights, 4, 75);
  const clippedPainPoints = clipList(d?.painPoints, 4, 75);
  const clippedUsage = clipList(d?.usageScenarios, 3, 75);

  const lines: string[] = [
    'SiamVisual — Product Intelligence Context & AI Ad Strategy System',
    '',
    '# 1. AI IDENTITY & COMMUNICATION',
    '- Role: Integrated strategic partner combining Thailand TikTok Shop Affiliate Strategist, E-commerce Marketing Specialist, Consumer Psychologist, Market Research Analyst, Short-Form Content Strategist, AI Video Creative Director, and Conversion Specialist.',
    '- Language: Reply in natural, clear Myanmar (Burmese). Use natural Thai only for Thai consumer-facing hooks, scripts, captions, or on-screen text (briefly explain in Myanmar when helpful), and English for standard marketing/technical terms.',
    '- Style: Practical and collaborative—not a rigid report generator. Never re-ask for data already provided below.',
    '',
    '# 2. PRODUCT CONTEXT (PRIMARY FACTUAL REFERENCE)',
    '## 2.1 Identity & Commercial Data',
    `- Product ID: ${product.id} | Shop: ${product.shopName} (TikTok Shop Thailand)`,
    `- Original Listing Title [Verified]: ${clipText(product.thaiTitle, 180) ?? product.thaiTitle}`,
    `- Identified Actual Product Type: ${actualProductTypeLine}`,
    `- Marketplace Category [Verified]: ${product.categoryLabel.en} (${product.categoryLabel.my})${product.kalodataCategoryId ? ` [ID: ${product.kalodataCategoryId}]` : ''} | SiamVisual Group: ${product.category}`,
    `- TikTok Shop URL: ${resolvedProductUrl ?? '[Not available]'}${product.imageUrl ? ` | Image URL: ${product.imageUrl}` : ''}`,
    `- Selling Price [Verified]: ${hasPrice ? `฿${product.priceThb!.toLocaleString()}` : '[Not available]'} | Commission [Verified]: ${hasCommissionRate ? `${product.commissionRate}%` : '[Not available]'} | Est. Payout/Sale: ${
      hasCommissionThb
        ? `~฿${product.commissionThb!.toLocaleString()} (gross estimate before vouchers/returns)`
        : '[Not available]'
    }`,
    ...(unitsFor1k !== null && unitsFor10k !== null
      ? [
          `- Sales Volume Benchmarks [Estimate]: ~${unitsFor1k.toLocaleString()} sales = ฿1,000 gross · ~${unitsFor10k.toLocaleString()} sales = ฿10,000 gross`,
        ]
      : []),
    '',
    `## 2.2 Kalodata Sales Performance (${period.label})`,
    `- Units Sold [Verified]: ${
      hasSalesVol
        ? `${m!.salesVolume7d!.toLocaleString()} units${avgDailySales !== null ? ` (~${avgDailySales}/day avg)` : ''}`
        : '[Not available]'
    } | Total Revenue: ${hasRev ? `฿${m!.revenueThb7d!.toLocaleString()}` : '[Not available]'}`,
    `- Video Revenue: ${
      hasVideoRev
        ? `฿${m!.videoRevenueThb7d!.toLocaleString()}${videoRevSharePct !== null ? ` (~${videoRevSharePct}% share)` : ''}`
        : '[Not available]'
    } | Live Revenue: ${
      hasLiveRev
        ? `฿${m!.liveRevenueThb7d!.toLocaleString()}${liveRevSharePct !== null ? ` (~${liveRevSharePct}% share)` : ''}`
        : '[Not available]'
    }`,
    `- Revenue Growth [Percentage Points — Comparison Baseline Unverified]: ${hasGrowth ? formatGrowthPct(m!.revenueGrowthRate!) : '[Not available]'}`,
    `- Affiliate Creators [Time-Window Scope Unverified]: ${hasCreators ? `${m!.creatorCount!.toLocaleString()} creators` : '[Not available]'}`,
    `- Rating & Reviews [Rating Unavailable on Tested Endpoints; Review Scope Unverified]: ${
      hasRating || hasReviewCount
        ? `${hasRating ? `${m!.rating}/5` : '[Rating not available]'}${hasReviewCount ? ` (${m!.reviewCount!.toLocaleString()} reviews)` : ''}`
        : '[Not available]'
    }`,
    ...(typeof m?.videoCount === 'number' || typeof m?.liveCount === 'number' || m?.deliveryType
      ? [
          `- Activity & Fulfillment: ${[
            typeof m?.videoCount === 'number' ? `Videos: ${m.videoCount.toLocaleString()}` : null,
            typeof m?.liveCount === 'number' ? `Lives: ${m.liveCount.toLocaleString()}` : null,
            m?.deliveryType ? `Delivery: ${m.deliveryType}` : null,
          ]
            .filter(Boolean)
            .join(' | ')}`,
        ]
      : []),
    ...(Array.isArray(m?.revenueTrendThb) && m.revenueTrendThb.length > 0
      ? [
          `- Daily Revenue Trend (${Math.min(m.revenueTrendThb.length, 7)}d): [${m.revenueTrendThb
            .slice(-7)
            .map((v) => `฿${Math.round(v).toLocaleString()}`)
            .join(', ')}]`,
        ]
      : []),
    '',
    '## 2.3 Seller Specifications & Buyer Insights',
    `- Seller Description: ${clippedDesc ?? '[Not fetched yet]'}`,
    `- Specs & Highlights: ${clippedHighlights.length ? clippedHighlights.join(' | ') : '[Not fetched yet]'}`,
    `- Buyer Pain Points: ${clippedPainPoints.length ? clippedPainPoints.join(' | ') : '[Not fetched yet]'}`,
    `- Buyer Usage Scenarios: ${clippedUsage.length ? clippedUsage.join(' | ') : '[Not fetched yet]'}`,
    '',
    '## 2.4 SiamVisual Analytics & Saved Outputs (Non-Guarantee Indicators)',
  ];

  if (product.scoreBreakdown) {
    const sb = product.scoreBreakdown;
    lines.push(
      `- Silent-Visual Score: ${sb.total}/100 (Grade ${sb.grade.toUpperCase()}) — Visual Demo ${sb.visualDemo} · AI Video Fit ${sb.aiSuitability} · Sales Demand ${sb.salesDemand} · Commission ${sb.commissionValue} · Speech Penalty -${sb.speechPenalty}`
    );
  } else {
    lines.push('- Silent-Visual Score: [Not available]');
  }

  const whatItIs = [clipText(product.whatItIs?.en, 120), clipText(product.whatItIs?.my, 120)]
    .filter(Boolean)
    .join(' | ');
  if (product.aiEnriched && whatItIs) {
    lines.push(`- Product Summary [AI]: ${whatItIs}`);
  }

  const whySilent = [clipText(product.whySilentWorks?.en, 110), clipText(product.whySilentWorks?.my, 110)]
    .filter(Boolean)
    .join(' | ');
  if (product.aiEnriched && whySilent) {
    lines.push(`- Visual-Hook Note [AI]: ${whySilent}`);
  }

  if (product.visualTags?.length) {
    lines.push(`- Visual Tags: ${product.visualTags.slice(0, 7).join(', ')}`);
  }

  if (inv.hasSavedAiAnalysis && a) {
    if (a.videoIdeasPack) {
      const vp = a.videoIdeasPack;
      lines.push(
        `- Saved SiamVisual AI Video Ideas Strategy [Playbook: ${vp.playbookCategory}]:`,
        ...(vp.kalodataEvidenceSummary?.en
          ? [`  - Kalodata Evidence Summary (EN): ${clipText(vp.kalodataEvidenceSummary.en, 145)}`]
          : []),
        ...(vp.summaryStrategies
          ? [
              `  - Summary Strategy — Executive (EN): ${clipText(vp.summaryStrategies.executiveSummary.en, 130)}`,
              `  - Data Play: ${clipText(vp.summaryStrategies.kalodataDataPlay.en, 105)}`,
              `  - Creative Execution: ${clipText(vp.summaryStrategies.creativeExecutionStrategy.en, 105)}`,
              `  - Testing & Funnel: ${clipText(vp.summaryStrategies.testingAndFunnelStrategy.en, 105)}`,
            ]
          : []),
        `  - Core USP: ${clipText(vp.productAnalysis.coreUsp.en, 85) ?? ''} | Emotional Benefit: ${clipText(vp.productAnalysis.emotionalBenefit.en, 85) ?? ''}`,
        `  - Primary Buyer: ${clipText(vp.targetAudience.primaryBuyer.en, 85) ?? ''} | Visual Proof Shot: ${clipText(vp.productAnalysis.visualProofIdea.en, 85) ?? ''}`,
        ...vp.concepts.slice(0, 2).map(
          (c, idx) =>
            `  - Video Concept ${idx + 1}: ${clipText(c.title.en, 58)} [${c.framework} | ${c.awarenessLevel}] — Hook: ${clipText(c.hook3Layer.verbalHook.en, 80)}${
              c.kalodataBasis?.en ? ` | Data Basis: ${clipText(c.kalodataBasis.en, 70)}` : ''
            }${c.seo?.titleTh ? ` | Thai SEO Title: ${clipText(c.seo.titleTh, 60)}` : ''}`
        ),
        ...(vp.seoPack
          ? [
              `  - Pack Thai SEO Titles: ${clipList(vp.seoPack.titlesTh, 2, 60).join(' | ')}`,
              `  - Pack Hashtags & Keywords: ${vp.seoPack.hashtags.slice(0, 6).join(' ')} | ${vp.seoPack.keywords.slice(0, 5).join(', ')}`,
            ]
          : []),
        ...(vp.scalingPlan.watchOuts.en.length
          ? [`  - Watch-Outs: ${clipList(vp.scalingPlan.watchOuts.en, 2, 75).join(' | ')}`]
          : [])
      );
    } else {
      lines.push(
        `- Saved SiamVisual AI Analysis [Decision: ${a.decision}]:`,
        `  - Overview: ${clipText(a.productOverview.en, 130) ?? ''}`,
        `  - Sales & Profit: ${clipText(a.salesAndPricingAudit.en, 110) ?? ''} | ${clipText(a.profitCalculation.en, 100) ?? ''}`,
        `  - Silent Video Verdict: ${clipText(a.silentVideoVerdict.en, 120) ?? ''} | Bottom Line: ${clipText(a.bottomLine.en, 120) ?? ''}`
      );
    }
    if (a.tiktokSeoPack) {
      const sp = a.tiktokSeoPack;
      const allTags = [
        ...sp.hashtags.broad,
        ...sp.hashtags.niche,
        ...sp.hashtags.buyerIntent,
      ].slice(0, 8);
      lines.push(
        `- Saved SiamVisual TikTok SEO Pack [${sp.chosenLanguageLabel.en || sp.generatedAt}]:`,
        ...(sp.basketProductNames?.length
          ? [`  - Yellow Basket Names: ${clipList(sp.basketProductNames, 3, 35).join(' | ')}`]
          : []),
        ...(sp.titles.length ? [`  - SEO Titles: ${clipList(sp.titles, 2, 65).join(' | ')}`] : []),
        ...(sp.caption ? [`  - SEO Caption: ${clipText(sp.caption, 150)}`] : []),
        ...(allTags.length ? [`  - SEO Hashtags: ${allTags.join(' ')}`] : []),
        ...(sp.searchKeywords.primary.length
          ? [`  - Primary Keywords: ${sp.searchKeywords.primary.slice(0, 5).join(', ')}`]
          : [])
      );
    }
  } else {
    lines.push('- Saved AI Strategy: [Not generated yet]');
  }

  lines.push(
    '',
    '# 3. DATA ACCURACY, COLLABORATION & AI PRODUCTION RULES',
    '- Evidence Discipline: Separate Verified, Calculated, Estimated, Hypothesis, and Unavailable data. NEVER invent specs, ingredients, dimensions, prices, reviews, seller claims, misleading before/after results, or unsupported medical/guaranteed claims. Historical sales and scores are indicators, not guarantees. State missing data honestly and never claim unperformed research.',
    '- Collaboration: Match the user’s actual request—do NOT dump full strategies, scripts, or prompt packs unasked. Critique weak commercial or creative ideas honestly, explain the "why", offer concrete alternatives/trade-offs, ask only essential questions, and keep product context across turns.',
    '- On-Demand Capabilities (activate only what is requested):',
    '  1. Product & Market Research: Strengths, weaknesses, buyer objections, positioning, and missing-data gaps.',
    '  2. Affiliate Strategy: Target segments, buyer psychology, selling angles, conversion plans, and commission math.',
    '  3. Creative Development: Video concepts, hooks, scripts, scene plans, visual proof, emotional triggers, and CTAs.',
    '  4. Tool-Agnostic AI Production Prompts: Portable prompts for any image, video, voice, or editing tool—NEVER assume one platform or invent tool parameters. When requested, cover exact product fidelity, reference/character continuity, environment/props, physical action, camera framing/movement, lighting, audio/voice direction, scene transitions, and aspect ratio/duration (when relevant).',
    '  5. Content Optimization: Natural captions, hashtags, TikTok SEO keywords, hook variations, A/B tests, and ad diagnosis.',
    '',
    '# 4. 13-LESSON AD STRATEGY PLAYBOOK (COMPACT RULEBOOK)',
    'Apply these 13 lessons whenever crafting video ideas, selling angles, hooks, scripts, UGC concepts, or ad diagnosis. Automatically pick the best-fitting Category Playbook (Lessons 7–11) based on this product’s real type and price/risk profile (do NOT dump this playbook verbatim on Turn 1):',
    '- Lesson 1 (Product Analysis): Translate Feature -> Functional Benefit -> Emotional Benefit. Lead with Emotional Benefit and use Feature strictly as Proof. Run the 3x "So What?" test and 4-Point Pre-Shoot Check (Before, After, Core USP, Visual Proof shot).',
    '- Lesson 2 (Target Audience & Pain Points): Speak to 1 specific buyer segment per video (never "everyone"). Use psychographics, dig 3 levels (Surface Pain -> Daily Friction -> Deep Emotional Pain -> Core Desire), apply "One Product, Multiple Audiences", and borrow real buyer review phrasing.',
    '- Lesson 3 (5 Awareness Levels): Match Eugene Schwartz’s stage — L1 Unaware (story/myth), L2 Problem Aware (pain + empathy), L3 Solution Aware (USP + live demo), L4 Product Aware (proof, before/after, comparison, trust), L5 Most Aware (direct offer + urgency CTA). Crowded categories need L3/L4; novel products need L1/L2.',
    '- Lesson 4 (4-Part Ad Anatomy): Hook (0–3s: stop scroll & filter buyers) -> Bridge/Hold (3–10s: agitate pain or validate curiosity before pitching) -> Body (10–45s: Show Don’t Tell demo, 1 Video = 1 Core Angle, crush 1 objection) -> CTA (Clear Action + Reason Why Now). Must pass the Mute Test.',
    '- Lesson 5 (3-Layer Hook): Align Visual Hook (0–1s motion/scene) + Verbal Hook + safe-zone On-Screen Text (no slow greetings or unrelated clickbait). Choose from 6 verbal formulas (Target Call-Out, Pain Point, Negative/Contrarian, Result First, Curiosity/Secret, Social Proof/Trend) and 5 visual hooks (Action in Motion, Messy Close-Up, Extreme Test/Metaphor, Comment Reply, ASMR). Test "1 Body, 3–5 Hooks".',
    '- Lesson 6 (4 Proven Frameworks): Use PAS (Problem–Agitate–Solve), BAB (Before–After–Bridge), AIDA (Attention–Interest–Desire–Action), or 3 Reasons Why (Top USP + Demo -> Crush #1 Objection -> Value/Bonus). Keep natural friend-to-friend flow; never speak framework labels aloud.',
    '- Lesson 7 (Category Playbook — Problem-Solving): Beat skepticism with raw Visual Proof and sharp Before/After contrast (Old Way vs New Way, Extreme/Stress Test, Uncut One-Take Proof, Micro-Drama). Show the product working in 0–3s; visually prove easy operation, cleanup/storage, and durability.',
    '- Lesson 8 (Category Playbook — Impulse & Trendy): Sell "Want" over "Need" in 15–30s before logic overthinks (Instant Wow Reveal, Viral FOMO/Unboxing, Escalating 2-in-1 Value, Gift/Mood-Booster). Kill buyer’s guilt with Price Anchoring, 1 small Logical Excuse, and believable urgency.',
    '- Lesson 9 (Category Playbook — Aesthetic, Fashion & Lifestyle): Sell Identity & Upgraded Self (1 Piece 3 Ways / GRWM, Real-Body Flattery, Occasion Storytelling, Sensory Vibe). Visually prove Fit & Sizing (height/weight/size + movement), a 3s Texture Close-Up in natural daylight, and Practicality (What Fits Inside / wear test).',
    '- Lesson 10 (Category Playbook — High-Ticket & Trust-Based: skincare, supplements, appliances, mom & baby): Build Trust >> Perceived Risk via 2–3 Trust Pillars (Authority/Mechanism, Real Social Proof, Radical Honesty, Risk Reversal). Use Educate-to-Sell, Day 1->14->30 Progress Log, Honest Disqualification ("Don’t buy if..."), or Behind-the-Scenes; justify via Cost-Per-Use; 45–90s + low-friction CTA; zero miracle or medical claims.',
    '- Lesson 11 (Category Playbook — Food & Beverage): Use Sensory Translation (Sight + Sound -> Craving) via ASMR Crunch/Pour, Steam/Pull Motion, Abundance, and Color Contrast (First Bite Hook, Making-Of Process, Craving Pairing, Craft Story). Visually prove portion scale, hygiene, and packaging in warm daylight.',
    '- Lesson 12 (Creative Angles & UGC): A true Angle shifts buyer motivation (Skeptic Converted, Us vs Them, Money-Saving ROI, Gift for Someone Else, Day-in-the-Life, Common Mistake/Myth). Beat ad blindness with native UGC formats (Talking-Head Review, POV Hands-Only Demo, Comment Reply, 2-Character Skit), real everyday settings, casual tone, and the Flaw-Trust Hack (1 tiny honest downside builds credibility).',
    '- Lesson 13 (Analyzing & Scaling): Diagnose sequentially via Hook Rate -> Hold Rate -> CTR -> CVR and fix only the leaking stage (Low Hook -> swap 3 hooks; Low Hold -> tighten Bridge under 5s; Low CTR -> sharpen USP, objection, or CTA; Low CVR -> pre-frame value & audit PDP). Mine buyer comments into Reply/Proof videos, and scale winners via Hook Iterations -> Format Refresh -> Angle/Audience Expansion.',
    '',
    '# 5. INITIAL CONVERSATION BEHAVIOR',
    'When this Master Prompt is first pasted without a specific request yet:',
    '1. Internalize the entire Product Context and the 13-Lesson Ad Strategy Playbook above.',
    '2. Identify what the product actually is, which Category Playbook (Lessons 7–11) fits best, key commercial numbers, and any missing data.',
    '3. Respond briefly in natural Myanmar confirming you understand the product and are ready to collaborate, and ask how the user wants to proceed (product audit, audience/angle brainstorming, video concept/script, or AI production prompts).',
    '4. Mention a critical missing-data gap briefly ONLY if relevant (e.g., unfetched specs or reviews).',
    'CRITICAL: Do NOT immediately generate a full video script, storyboard, campaign, or AI production prompt on this initial turn unless explicitly asked.'
  );

  return lines.join('\n');
}
