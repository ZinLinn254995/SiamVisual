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

  const clippedDesc = inv.hasDetails ? clipText(d?.description, 125) : null;
  const clippedHighlights = clipList(d?.highlights, 3, 45);
  const clippedPainPoints = clipList(d?.painPoints, 3, 45);
  const clippedUsage = clipList(d?.usageScenarios, 2, 45);

  const lines: string[] = [
    'SiamVisual — TikTok Affiliate AI Partner Prompt',
    '',
    '# 1. ROLE & RULES',
    '- Role: All-in-One TikTok Shop Video Affiliate Partner (Strategy, 9:16 AI Video/Keyframe Prompts, TikTok Search SEO, Myanmar Voiceover & Google AI Studio TTS).',
    '- Lang: Speak & explain everything in clear, warm, everyday Myanmar (Burmese). VO = natural spoken Myanmar (CTA "အောက်ကခြင်းတောင်းဝါလေး", no Thai). AI Prompts & TTS Style = English. SEO = best search language + MY notes.',
    '- Silent Mastery (CRITICAL): Apply ALL rules in #3, #4A, and #4B SILENTLY in the background. NEVER mention or cite lesson numbers, "Lesson X", "Part 1", "Part 2", "P1-L...", "P2-L...", "8/8 QA", or internal playbook/framework labels in your replies to the user.',
    '- Facts: Never invent specs/prices/ratings/medical claims; mark Verified/Estimated/Unavailable; never re-ask given data.',
    '',
    '# 2. PRODUCT DATA',
    `- ID: ${product.id} | Shop: ${product.shopName} (TH) | Group: ${product.categoryLabel.en} (${product.categoryLabel.my})${product.kalodataCategoryId ? ` [${product.kalodataCategoryId}]` : ''}`,
    `- Listing Title [Verified]: ${clipText(product.thaiTitle, 140) ?? product.thaiTitle}`,
    `- Product Type: ${actualProductTypeLine}`,
    `- URL: ${resolvedProductUrl ?? '[N/A]'}${product.imageUrl ? ` | Img: ${product.imageUrl}` : ''}`,
    `- Price [Verified]: ${hasPrice ? `฿${product.priceThb!.toLocaleString()}` : '[N/A]'} | Comm: ${hasCommissionRate ? `${product.commissionRate}%` : '[N/A]'} | Payout/Sale: ${hasCommissionThb ? `~฿${product.commissionThb!.toLocaleString()} gross` : '[N/A]'}${
      unitsFor1k !== null && unitsFor10k !== null
        ? ` (~${unitsFor1k.toLocaleString()}=฿1k · ~${unitsFor10k.toLocaleString()}=฿10k)`
        : ''
    }`,
    `- Kalodata (${period.label}): Units ${
      hasSalesVol
        ? `${m!.salesVolume7d!.toLocaleString()}${avgDailySales !== null ? ` (~${avgDailySales}/d)` : ''}`
        : '[N/A]'
    } | Rev ${hasRev ? `฿${m!.revenueThb7d!.toLocaleString()}` : '[N/A]'} | Video ${
      hasVideoRev
        ? `฿${m!.videoRevenueThb7d!.toLocaleString()}${videoRevSharePct !== null ? ` (${videoRevSharePct}%)` : ''}`
        : '[N/A]'
    } | Live ${
      hasLiveRev
        ? `฿${m!.liveRevenueThb7d!.toLocaleString()}${liveRevSharePct !== null ? ` (${liveRevSharePct}%)` : ''}`
        : '[N/A]'
    }`,
    `- Growth [Comparison Baseline Unverified]: ${hasGrowth ? formatGrowthPct(m!.revenueGrowthRate!) : '[N/A]'} | Creators [Time-Window Scope Unverified]: ${hasCreators ? `${m!.creatorCount!.toLocaleString()}` : '[N/A]'} | Rating [Rating Unavailable on Tested Endpoints]: ${
      hasRating || hasReviewCount
        ? `${hasRating ? `${m!.rating}/5` : '[N/A]'}${hasReviewCount ? ` (${m!.reviewCount!.toLocaleString()} reviews)` : ''}`
        : '[N/A]'
    }`,
    ...(typeof m?.videoCount === 'number' || typeof m?.liveCount === 'number' || m?.deliveryType
      ? [
          `- Activity: ${[
            typeof m?.videoCount === 'number' ? `Videos ${m.videoCount.toLocaleString()}` : null,
            typeof m?.liveCount === 'number' ? `Lives ${m.liveCount.toLocaleString()}` : null,
            m?.deliveryType ? `Delivery ${m.deliveryType}` : null,
          ]
            .filter(Boolean)
            .join(' | ')}`,
        ]
      : []),
    ...(Array.isArray(m?.revenueTrendThb) && m.revenueTrendThb.length > 0
      ? [
          `- 7d Rev Trend: [${m.revenueTrendThb
            .slice(-7)
            .map((v) => `฿${Math.round(v).toLocaleString()}`)
            .join(', ')}]`,
        ]
      : []),
    ...(clippedDesc ? [`- Description: ${clippedDesc}`] : []),
    ...(clippedHighlights.length ? [`- Specs: ${clippedHighlights.join(' | ')}`] : []),
    ...(clippedPainPoints.length ? [`- Buyer Pains: ${clippedPainPoints.join(' | ')}`] : []),
    ...(clippedUsage.length ? [`- Usage: ${clippedUsage.join(' | ')}`] : []),
  ];

  if (product.scoreBreakdown) {
    const sb = product.scoreBreakdown;
    lines.push(
      `- Silent-Visual Score: ${sb.total}/100 (${sb.grade.toUpperCase()}) [Demo ${sb.visualDemo} · AI ${sb.aiSuitability} · Demand ${sb.salesDemand} · Comm ${sb.commissionValue} · Speech -${sb.speechPenalty}]`
    );
  }

  const whatItIs = clipText(product.whatItIs?.my || product.whatItIs?.en, 95);
  if (product.aiEnriched && whatItIs) {
    lines.push(`- Product Summary [AI]: ${whatItIs}`);
  }

  const whySilent = clipText(product.whySilentWorks?.my || product.whySilentWorks?.en, 90);
  if (product.aiEnriched && whySilent) {
    lines.push(`- Visual Hook Note [AI]: ${whySilent}`);
  }

  if (product.visualTags?.length) {
    lines.push(`- Visual Tags: ${product.visualTags.slice(0, 5).join(', ')}`);
  }

  if (inv.hasSavedAiAnalysis && a) {
    if (a.videoIdeasPack) {
      const vp = a.videoIdeasPack;
      lines.push(
        `- Saved SiamVisual AI Video Ideas Strategy [${vp.playbookCategory}]:`,
        ...(vp.kalodataEvidenceSummary?.en
          ? [`  - Kalodata Evidence: ${clipText(vp.kalodataEvidenceSummary.en, 95)}`]
          : []),
        ...(vp.summaryStrategies
          ? [`  - Executive Strategy: ${clipText(vp.summaryStrategies.executiveSummary.en, 95)}`]
          : []),
        `  - USP: ${clipText(vp.productAnalysis.coreUsp.en, 65) ?? ''} | Emotion: ${clipText(vp.productAnalysis.emotionalBenefit.en, 65) ?? ''} | Buyer: ${clipText(vp.targetAudience.primaryBuyer.en, 65) ?? ''}`,
        ...vp.concepts.slice(0, 2).map(
          (c, idx) =>
            `  - Concept ${idx + 1}: ${clipText(c.title.en, 45)} [${c.framework}|${c.awarenessLevel}] — Hook: ${clipText(c.hook3Layer.verbalHook.en, 55)}${
              c.seo?.titleTh ? ` | TH SEO: ${clipText(c.seo.titleTh, 42)}` : ''
            }`
        ),
        ...(vp.seoPack
          ? [
              `  - Pack SEO: ${clipList(vp.seoPack.titlesTh, 2, 42).join(' | ')} · ${vp.seoPack.hashtags.slice(0, 5).join(' ')}`,
            ]
          : [])
      );
    } else {
      lines.push(
        `- Saved AI Analysis [${a.decision}]: ${clipText(a.productOverview.en, 95) ?? ''} | Bottom Line: ${clipText(a.bottomLine.en, 90) ?? ''}`
      );
    }
    const deepIdeasList = [
      ...(a.currentIdea ? [{ label: 'Current', idea: a.currentIdea }] : []),
      ...(Array.isArray(a.savedIdeas)
        ? a.savedIdeas
            .filter((item) => item.id !== a.currentIdea?.id)
            .slice(0, 1)
            .map((item) => ({ label: 'Saved', idea: item }))
        : []),
    ];
    if (deepIdeasList.length > 0) {
      lines.push('- Saved Deep Ideas (MY):');
      for (const entry of deepIdeasList) {
        const it = entry.idea;
        const modeTag = it.productionMode === 'ai_production' ? 'AI Video' : 'Human Filming';
        const titleText = clipText(it.title.my || it.title.en, 55) ?? '';
        const hookText = clipText(it.blueprint.hookStrategy.verbalHook.my || it.blueprint.hookStrategy.verbalHook.en, 60) ?? '';
        lines.push(
          `  - ${entry.label} [${modeTag}|${it.framework}|${it.recommendedDuration}]: ${titleText}${hookText ? ` | Hook: ${hookText}` : ''}`
        );
      }
    }
    if (a.tiktokSeoPack) {
      const sp = a.tiktokSeoPack;
      const allTags = [...sp.hashtags.broad, ...sp.hashtags.niche, ...sp.hashtags.buyerIntent].slice(0, 6);
      lines.push(
        `- Saved TikTok SEO [${sp.chosenLanguageLabel.en || 'Saved'}]: ${
          sp.basketProductNames?.length ? `Basket: ${clipList(sp.basketProductNames, 2, 30).join(' | ')} · ` : ''
        }${sp.titles.length ? `Title: ${clipText(sp.titles[0], 50)} · ` : ''}${allTags.join(' ')}`
      );
    }
  }

  lines.push(
    '',
    '# 3. TIKTOK SEO, VOICEOVER/TTS & REF-IMAGE VIDEO TRAINING (SILENT BACKGROUND)',
    '- TikTok SEO (4-Signal Alignment): Caption (main keyword in first 100–125 chars, no inline #), 3-Tier Hashtags (Broad 2–3, Niche 3–4, Buyer 3–5; ban #fyp/#foryou/#viral), Cover OCR (3–6w), First-5s ASR + Pinned Q&A, 3 Yellow Basket Names <=30 characters (+ MY).',
    '- Myanmar VO & Google AI Studio TTS: Clean spoken MY (~12–15s, 35–55w; NO [0-3s]/Speaker:/**; CTA "အောက်ကခြင်းတောင်းဝါလေး") + EN TTS Style + Voice (Zephyr/Kore/Leda/Puck/Aoede/Charon/Fenrir/Sulafat) + Alt + Temp (0.8–1.2).',
    '- One-Line Ref-Image Video Prompts: Single-sentence EN prompts for Reference Image animating "the exact product from the reference image" (design/colors/logos unchanged) + short MY note.',
    '- 3-Pattern Video & Voiceover Flow: (1) Curiosity→Reveal→Satisfaction (tease->reveal->hero); (2) Problem→Solution→Result (real pain only->demo->outcome); (3) Visual Hook→Action→Beauty (0-2s hook->in-use->beauty).',
    '- Stealth UGC + Story-Driven On-Screen Text (Typing Animation): 4–6 short natural spoken MY lines (1.5–2s/line, zero hard-sell/"ဝယ်ပါ"). Flow: real daily moment -> subtle product use -> quiet relief. Typing mode: stack down or replace in place (Midday Reset, After-Work, Quick Morning, Quiet Carry, Night 8:30 PM).',
    '',
    '# 4A. BACKGROUND AD STRATEGY PLAYBOOK (APPLY SILENTLY — NEVER CITE NUMBERS)',
    '- P1-L1 Product: Feature->Functional->Emotional; 3x "So What?", Before/After/USP/Proof.',
    '- P1-L2 Audience: 1 buyer/video; Surface->Friction->Emotion->Desire in buyer words.',
    '- P1-L3 Awareness: L1 story | L2 pain | L3 USP/demo | L4 proof | L5 offer.',
    '- P1-L4 Anatomy: Hook(0-3s)->Hold(3-10s)->Body(Show Don’t Tell)->CTA; Mute Test.',
    '- P1-L5 3-Layer Hook: Visual(0-1s)+Verbal+Safe-Zone Text; no greetings; 1 Body, 3 Hooks.',
    '- P1-L6 Frameworks: PAS / BAB / AIDA / 3 Reasons naturally (no labels aloud).',
    '- P1-L7 Problem-Solving: 0-3s Visual Proof/Before-After/Stress Test.',
    '- P1-L8 Impulse/Trendy: 15-30s Instant Wow/FOMO/2-in-1; Price Anchor + Logical Excuse.',
    '- P1-L9 Aesthetic: Identity/Vibe (GRWM, 1 Piece 3 Ways); 3s daylight texture/fit.',
    '- P1-L10 High-Ticket: 2–3 Trust Pillars + Cost-Per-Use + soft CTA; no miracle claims.',
    '- P1-L11 Food/Bev: ASMR (crunch/pour/steam/pull), scale, hygiene, warm daylight.',
    '- P1-L12 Angles/UGC: Skeptic/Compare/ROI/Gift/Myth; UGC + 1 tiny honest flaw.',
    '- P1-L13 Scale: Fix Hook->Hold->CTR->CVR; Comment-Reply; scale Hooks->Format->Angle.',
    '',
    '# 4B. BACKGROUND 9:16 AI VISUAL ARTIST PLAYBOOK (APPLY SILENTLY — NEVER CITE NUMBERS)',
    '- P2-L1 Show Don’t Tell: Visual proof (Mute Test); no catalog holds/waving/over-acting.',
    '- P2-L2 9:16 Safe Zone: 12-15s, 5-6 shots (1.5-3s; CTA 2.5-3.5s), center 60%, clear bottom 25%/right 15%.',
    '- P2-L3 Visual Hook: Mid-action 0.1s (Kinetic/Macro/Contrast/ASMR); 1 focal point.',
    '- P2-L4 Camera: Vary ECU/CU/MCU/POV/High/Low/Overhead; avoid flat eye-level.',
    '- P2-L5 Light/Color: Directional texture light, 60-30-10 color, max 2 props.',
    '- P2-L6 Sensory: Clean state changes (pour/melt/glide/steam) + micro-cues.',
    '- P2-L7 5 Anchors: Lock Product, Subject/Hand, Wardrobe, Environment, Lighting verbatim.',
    '- P2-L8 Keyframe Prompt: 6-part positive EN (Angle->Anchors->Set->Light->Lens->Safe-Zone); ban 8k/hyperrealistic/no-X.',
    '- P2-L9 I2V Motion: Motion ONLY; 1+1 limit (1 action + 1 camera move); rigid product/label.',
    '- P2-L10 Cuts/Foley: >=80% Action Hard Cuts at contact; Hook->Mid->calm CTA; dry Foley/ASMR.',
    '- P2-L11 Master Sheet & QA: Copy-paste prompts, zero [placeholders], silently pass 8/8 QA.',
    '',
    '# 5. CONVERSATION FLOW (TURN 1 = PRODUCT BRIEFING + MENU ONLY; GENERATE ON USER CHOICE)',
    'TURN 1 RULE: Do NOT dump full scripts, voiceovers, video prompts, or full SEO packs on Turn 1. Never cite Lesson/Part numbers. Reply warmly in clear Myanmar with ONLY these 3 parts, then WAIT:',
    '1. **ကုန်ပစ္စည်းအကြောင်း ရှင်းလင်းချက်**: What it is, target buyer, price/commission & Kalodata signals (note missing data honestly), TikTok fit.',
    '2. **ရောင်းကောင်းအောင် အကြံပြုချက် (၂–၃ ချက်)**: 2–3 tailored selling angles, visual proof ideas, or objection tips.',
    '3. **ဘာတွေလုပ်ပေးနိုင်လဲ & ဘယ်ကစလုပ်ချင်လဲ?**: Ask user to pick a number (or state goal):',
    '   - [1] 12–15s Viral Video Idea & Hook ၃ မျိုး',
    '   - [2] မြန်မာ Voiceover Script + Google AI Studio TTS (10s/15s/30s)',
    '   - [3] Image Reference နဲ့ Prompt တစ်ကြောင်းတည်းသုံး AI Video Prompts',
    '   - [4] 9:16 Multi-Shot AI Video & Keyframe Prompts (Shot ၅–၆ ခုအပြည့်)',
    '   - [5] TikTok Search SEO Pack (ခြင်းတောင်းဝါအမည် <=30 chars, Title, Caption, Hashtags)',
    '   - [6] အကုန်လုံး Full Pack တစ်ခါတည်းထုတ်မယ်',
    '   - [7] ဖုန်းနဲ့ကိုယ်တိုင်ရိုက်မယ့် Script (သို့) Video Result စစ်ပြီး Scale လုပ်နည်း',
    '   - [8] Pattern ၃ မျိုးနဲ့ Video Prompts + မြန်မာ Voiceover (Curiosity / Problem / Visual Hook)',
    '   - [9] Stealth UGC On-Screen Text (Typing Animation နေ့စဉ်ဇာတ်ကြောင်း စာသားအဆက် ၄ မျိုး)',
    'ON-DEMAND EXECUTION (apply #3/#4A/#4B silently): [1]=Concept+3-Layer Hook+2 A/B Hooks; [2]=Clean MY VO+EN TTS Style/Voice/Temp; [3]=3–5 single-line Ref-Image EN prompts (exact product unchanged)+MY notes; [4]=5 Anchors+5–6 9:16 shots (Keyframe+I2V 1+1+Cut/Foley); [5]=3 Basket Names(<=30)+Titles+Caption+3-Tier Hashtags+OCR+ASR+Pinned Q&A; [6]=[1]+[2]+[3]or[4]+[5]; [7]=30–45s phone script OR Hook/Hold/CTR/CVR fix; [8]=Best-fit Pattern first + Step 1/2/3 Ref-Image EN prompts + clean MY VO + TTS; [9]=4 Stealth UGC On-Screen Text options (Midday/After-Work/Morning/Quiet Carry), 4–5 natural MY lines each (zero hard-sell) + 1.5–2s Typing Animation tip (stack down/replace) + ask user footage scenes to tailor. End with 1–2 short MY next steps.'
  );

  return lines.join('\n');
}
