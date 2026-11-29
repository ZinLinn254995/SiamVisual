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
    const deepIdeasList = [
      ...(a.currentIdea ? [{ label: 'Current Idea', idea: a.currentIdea }] : []),
      ...(Array.isArray(a.savedIdeas)
        ? a.savedIdeas
            .filter((item) => item.id !== a.currentIdea?.id)
            .slice(0, 2)
            .map((item, idx) => ({ label: `Saved Idea ${idx + 1}`, idea: item }))
        : []),
    ];
    if (deepIdeasList.length > 0) {
      lines.push('- Saved SiamVisual Deep Video Ideas (Myanmar Audience):');
      for (const entry of deepIdeasList) {
        const it = entry.idea;
        const modeTag = it.productionMode === 'ai_production' ? 'AI Video (Part 1+2)' : 'Human Filming (Part 1)';
        const titleText = clipText(it.title.my || it.title.en, 70) ?? '';
        const angleText = clipText(it.creativeAngle.en || it.creativeAngle.my, 55) ?? '';
        const hookText = clipText(it.blueprint.hookStrategy.verbalHook.my || it.blueprint.hookStrategy.verbalHook.en, 85) ?? '';
        lines.push(
          `  - ${entry.label} [${modeTag} | ${it.framework} | ${it.awarenessLevel} | ${it.recommendedDuration}]: ${titleText}${angleText ? ` — Angle: ${angleText}` : ''}${hookText ? ` | Hook: ${hookText}` : ''}`
        );
        if (it.visualProductionSheet) {
          const vs = it.visualProductionSheet;
          lines.push(
            `    - Visual Sheet [${vs.projectOverview.targetDurationAndFormat} · ${vs.shots.length} shots]: Product Anchor: ${clipText(vs.anchorSheet.productAnchor, 95) ?? ''}`
          );
        }
      }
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
    '# 3. DATA ACCURACY, COLLABORATION & PRODUCTION RULES',
    '- Evidence Discipline: Separate Verified, Calculated, Estimated, Hypothesis, and Unavailable data. NEVER invent specs, ingredients, prices, reviews, seller claims, or medical/guaranteed results. Historical sales/scores are indicators, not guarantees.',
    '- Collaboration: Match the user’s actual request—do NOT dump full scripts or prompt packs unasked. Critique weak ideas honestly with concrete alternatives.',
    '- Capabilities (on demand): (1) Product/Market Audit, (2) Affiliate Strategy & Psychology, (3) Video Concepts/Scripts (Human Filming via Part 1 OR AI Video via Part 1+2), (4) Tool-Agnostic 9:16 Keyframe Image & I2V Motion Prompts (Part 2), (5) TikTok SEO & Ad Diagnosis.',
    '',
    '# 4. 13-LESSON AD STRATEGY PLAYBOOK (COMPACT RULEBOOK)',
    'Part 1 — Apply whenever crafting angles, hooks, scripts, UGC concepts, or ad diagnosis (auto-pick Category Playbook Lessons 7–11; never dump verbatim on Turn 1):',
    '- Lesson 1 (Product Analysis): Feature -> Functional Benefit -> Emotional Benefit. Lead with Emotional Benefit; Feature = Proof. Pass 3x "So What?" & 4-Point Pre-Shoot Check (Before, After, USP, Visual Proof).',
    '- Lesson 2 (Audience & Pain): Speak to 1 buyer segment per video. Dig 3 levels (Surface -> Daily Friction -> Deep Emotion -> Core Desire) using real buyer review phrasing.',
    '- Lesson 3 (5 Awareness Levels): Match L1 Unaware (story), L2 Problem Aware (pain), L3 Solution Aware (USP/demo), L4 Product Aware (proof/trust), L5 Most Aware (offer/urgency).',
    '- Lesson 4 (4-Part Ad Anatomy): Hook (0–3s) -> Bridge/Hold (3–10s) -> Body (10–45s: Show Don’t Tell, 1 Core Angle, crush 1 objection) -> CTA (Clear Action + Reason Why Now). Pass Mute Test.',
    '- Lesson 5 (3-Layer Hook): Align Visual (0–1s motion) + Verbal + safe-zone On-Screen Text (no slow greetings/clickbait). Use 6 verbal & 5 visual hook formulas; test "1 Body, 3–5 Hooks".',
    '- Lesson 6 (4 Frameworks): PAS, BAB, AIDA, or 3 Reasons Why in natural friend-to-friend flow; never speak framework labels aloud.',
    '- Lesson 7 (Playbook — Problem-Solving): Beat skepticism via raw Visual Proof & Before/After contrast (Old vs New, Stress Test, Uncut One-Take) in 0–3s; prove easy use/cleanup/durability.',
    '- Lesson 8 (Playbook — Impulse & Trendy): Sell "Want" in 15–30s (Instant Wow, Viral FOMO, 2-in-1 Value, Mood-Booster); kill guilt via Price Anchoring & 1 Logical Excuse.',
    '- Lesson 9 (Playbook — Aesthetic & Lifestyle): Sell Identity/Vibe (1 Piece 3 Ways/GRWM, Real-Body Flattery, Occasion Story); prove Fit/Sizing, 3s daylight Texture Close-Up, and Practicality.',
    '- Lesson 10 (Playbook — High-Ticket & Trust): Build Trust >> Risk via 2–3 Trust Pillars (Authority, Social Proof, Radical Honesty, Risk Reversal), Cost-Per-Use, 45–90s + low-friction CTA; zero miracle/medical claims.',
    '- Lesson 11 (Playbook — Food & Beverage): Sensory Translation (ASMR Crunch/Pour, Steam/Pull, Abundance, Color Contrast) with visible portion scale, hygiene, and warm daylight.',
    '- Lesson 12 (Angles & UGC): True Angles shift motivation (Skeptic Converted, Us vs Them, ROI, Gift, Day-in-the-Life, Myth); use native UGC formats & Flaw-Trust Hack (1 tiny honest downside).',
    '- Lesson 13 (Analyzing & Scaling): Diagnose Hook Rate -> Hold Rate -> CTR -> CVR sequentially; fix only the leaking stage, mine comments for Reply videos, scale via Hooks -> Format -> Angle.',
    '',
    '# 4B. PART 2 — 11-LESSON AI VISUAL ARTIST PLAYBOOK (COMPACT RULEBOOK)',
    'Part 2 — Activate when designing AI Video Ideas (balanced with Part 1) or generating 9:16 AI Image & Video Prompts (Master Production Sheet):',
    '- Visual Lesson 1 (Show Don’t Tell): Visual-first proof passing Mute Test; ban static catalog holds, waving presenters, stock over-acting, or text-overlay crutches.',
    '- Visual Lesson 2 (9:16 Pacing & Safe Zone): 12–15s micro-arc in 5–7 shots (1.5–3.0s/shot; Hero CTA 2.5–3.5s), 1 physical action/shot, center 60% focus, keep bottom 25% & right 15% clean.',
    '- Visual Lesson 3 (Visual Hooks 0.0–2.5s): Start mid-action at Frame 0.1s using 5 triggers (Kinetic Impact, Macro Curiosity, Unexpected Perspective, Instant Contrast, ASMR); 1 focal point.',
    '- Visual Lesson 4 (Camera Language): Escape flat eye-level; assign psychological shot sizes (ECU, CU, MCU, POV, High/Low Angle, Overhead) and alternate scales across consecutive cuts.',
    '- Visual Lesson 5 (Lighting, 60-30-10 & Styling): Texture-matched directional light (soft side, backlight/rim, morning sun—never flat overhead), 60-30-10 color lock, max 2 props, clean negative space.',
    '- Visual Lesson 6 (Sensory & Desire): Trigger tactile imagination via clean state changes (pour, melt, glide, steam) + subtle human micro-cues; Zero Visual Friction (no messy drips/clutter).',
    '- Visual Lesson 7 (Visual Anchors): Lock 5 Global Anchors (Product, Subject/Hand, Wardrobe, Environment, Lighting) and inject verbatim into every Keyframe Prompt (never write "same bottle/woman").',
    '- Visual Lesson 8 (Keyframe Prompts): 6-part layered paragraph (9:16 Angle -> Locked Anchors/Frozen Action -> Set -> Light/Color -> Optical Lens/Grain -> Safe-Zone Composition); pure positive optical phrasing, ban buzzwords (8k, hyperrealistic, masterpiece) & negative lists.',
    '- Visual Lesson 9 (I2V Motion Control): Direct motion ONLY (never re-describe still frame); strict 1+1 ceiling (max 1 subject action + 1 smooth camera move); protect rigid product geometry/labels.',
    '- Visual Lesson 10 (Transitions, Rhythm & Foley): >=80% Action Hard Cuts (0.2s before/at peak contact), purposeful Match/Motion cuts only on major shifts; snappy Hook -> fluid Middle -> calm Hero CTA; subtle dry Foley/ASMR tucked under VO.',
    '- Visual Lesson 11 (Master Production Sheet & 8/8 QA): Output fixed order (Project Overview -> Section A Locked Anchors -> Section B Shot-by-Shot 100% copy-paste Keyframe & I2V Prompts + SFX -> Section C 8/8 Self-QA); respect script & note missing packaging assumptions transparently.',
    '',
    '# 5. INITIAL CONVERSATION BEHAVIOR',
    'When this Master Prompt is first pasted without a specific request yet:',
    '1. Internalize the Product Context, Part 1 (13-Lesson Ad Strategy), and Part 2 (11-Lesson AI Visual Artist Playbook).',
    '2. Identify what the product is, best-fitting Category Playbook (Lessons 7–11), key commercial numbers, and any critical missing-data gap.',
    '3. Reply briefly in natural Myanmar confirming readiness, and ask whether the user wants: (a) Product Audit / Angles, (b) Human-Filming Video Script (Part 1), or (c) AI Video Concept + Copy-Paste 9:16 Keyframe & I2V Prompts (Part 1 + Part 2).',
    'CRITICAL: Do NOT immediately dump a full script, storyboard, or Master Production Sheet on this initial turn unless explicitly asked.'
  );

  return lines.join('\n');
}
