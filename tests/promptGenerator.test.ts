import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  PROMPT_STYLE_CATEGORIES,
  READY_MADE_PROMPT_STYLES,
  detectProductPromptProfile,
  generateReadyStylePrompt,
  getRecommendedPromptStyleIds,
  getValidProductReferenceImages,
} from '../src/lib/promptStyleLibrary';
import { PromptGeneratorSection } from '../src/components/PromptGeneratorSection';
import {
  generateCustomStylePromptWithAi,
  isValidPromptStyleId,
  normalizeOneLinePrompt,
} from '../server/stylePromptService';
import type { ProductItem } from '../src/types';

function makeProduct(overrides: Partial<ProductItem> = {}): ProductItem {
  return {
    id: 'prod-1',
    thaiTitle: 'เซรั่มบำรุงผิวหน้า วิตามินซี 30ml',
    clearTitle: { my: 'ဗီတာမင်စီ မျက်နှာလိမ်း Serum', en: 'Vitamin C Facial Serum 30ml' },
    whatItIs: { my: 'အသားအရေတောက်ပစေသော Serum', en: 'Brightening facial serum' },
    whySilentWorks: { my: 'Visual Demo ကောင်း', en: 'Great visual demo' },
    category: 'beauty',
    categoryLabel: { my: 'အလှကုန်နှင့် အသားအရေ', en: 'Beauty & Personal Care' },
    shopName: 'Glow Lab TH',
    priceThb: 299,
    commissionRate: 0.15,
    commissionThb: 45,
    imageUrl: 'https://cdn.example.com/serum-main.jpg',
    imageUrls: [
      'https://cdn.example.com/serum-main.jpg',
      'https://cdn.example.com/serum-side.jpg',
    ],
    visualTags: ['skincare', 'serum'],
    ...overrides,
  };
}

test('contains all 425 unique categorized ready-made styles in exact order across 16 categories', () => {
  assert.equal(READY_MADE_PROMPT_STYLES.length, 425);
  const first40Expected = [
    'Cinematic Luxury Reveal',
    'Magical Transformation',
    'Water Splash Motion',
    'Futuristic Hologram',
    'Nature Bloom',
    'Fire & Flame',
    'Ice & Freeze',
    'Explosion Reveal',
    '3D Floating Product',
    'Neon Energy',
    'Golden Particle Luxury',
    'Glass & Reflection',
    'Portal Reveal',
    'Wind & Motion',
    'Macro Detail Showcase',
    'Miniature World',
    'Particle Transformation',
    'Studio Spotlight',
    'Surreal Dream World',
    'Dynamic Camera Orbit',
    'Magnetic Attraction',
    'Liquid Metal Flow',
    'Crystal Shatter',
    'Smoke Reveal',
    'Gravity Defying',
    'Light Painting',
    'Fabric Wave Motion',
    'Cosmic Galaxy',
    'Geometric Motion',
    'Time Freeze',
    'Ink in Water',
    'Rainbow Prism',
    'Sandstorm Reveal',
    'Robotic Assembly',
    'Origami Transformation',
    'Bubble World',
    'Mirror Dimension',
    'Speed Ramp Action',
    'Underwater Fantasy',
    'Color Powder Burst',
  ];

  assert.deepEqual(
    READY_MADE_PROMPT_STYLES.slice(0, 40).map((s) => s.name),
    first40Expected,
  );
  assert.equal(READY_MADE_PROMPT_STYLES[40].name, 'Velvet Curtain Reveal');
  assert.equal(READY_MADE_PROMPT_STYLES[99].name, 'Crystal Cave Radiance');
  assert.equal(READY_MADE_PROMPT_STYLES[100].name, 'Fashion Model Runway Hold');
  assert.equal(READY_MADE_PROMPT_STYLES[149].name, 'Mythical Phoenix Guardian');
  assert.equal(READY_MADE_PROMPT_STYLES[150].name, 'Giant Billboard Illusion');
  assert.equal(READY_MADE_PROMPT_STYLES[199].name, 'Midnight Champagne Countdown');
  assert.equal(READY_MADE_PROMPT_STYLES[200].name, 'Outfit Mirror Try-On');
  assert.equal(READY_MADE_PROMPT_STYLES[212].name, 'Shoe Step Street Walk');
  assert.equal(READY_MADE_PROMPT_STYLES[249].name, 'Pet Owner & Pet In-Use');
  assert.equal(READY_MADE_PROMPT_STYLES[250].name, 'Jaw-Drop Cartoon Shock');
  assert.equal(READY_MADE_PROMPT_STYLES[260].name, 'Cat Table Push Twist');
  assert.equal(READY_MADE_PROMPT_STYLES[299].name, 'Comedy Mic-Drop Finale');
  assert.equal(READY_MADE_PROMPT_STYLES[300].name, 'Total AI Freestyle');
  assert.equal(READY_MADE_PROMPT_STYLES[310].name, 'Unhinged Viral Chaos');
  assert.equal(READY_MADE_PROMPT_STYLES[349].name, "Ultimate AI Dealer's Choice");
  assert.equal(READY_MADE_PROMPT_STYLES[350].name, 'Helicopter Sky Drop FOOH');
  assert.equal(READY_MADE_PROMPT_STYLES[386].name, 'Holy-Grail Halo Spotlight');
  assert.equal(READY_MADE_PROMPT_STYLES[387].name, 'Crisp Fingernail Tap Macro');
  assert.equal(READY_MADE_PROMPT_STYLES[424].name, 'Zen River Stone Spa Stillness');
  assert.deepEqual(
    READY_MADE_PROMPT_STYLES.map((s) => s.number),
    Array.from({ length: 425 }, (_, i) => i + 1),
  );

  // Unique IDs and unique names
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.id)).size, 425);
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.name)).size, 425);

  // Completed 50-style categories
  const full50Categories = [
    'character_showcase',
    'character_in_use',
    'comedy_funny',
    'ai_freestyle',
    'viral_tiktok_hooks',
    'asmr_sensory',
  ] as const;
  for (const catId of full50Categories) {
    const catCount = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === catId).length;
    assert.equal(catCount, 50, `Expected ${catId} to have 50 styles`);
  }

  // Every style belongs to one of the 16 defined categories, and every category is populated
  assert.equal(PROMPT_STYLE_CATEGORIES.length, 16);
  const validCategoryIds = new Set(PROMPT_STYLE_CATEGORIES.map((c) => c.id));
  const usedCategoryIds = new Set<string>();

  for (const style of READY_MADE_PROMPT_STYLES) {
    assert.ok(validCategoryIds.has(style.styleCategory), `Invalid category on ${style.id}`);
    usedCategoryIds.add(style.styleCategory);
    assert.ok(style.descMy.trim().length > 0, `descMy missing for ${style.name}`);
    assert.ok(style.bestForLabelMy.trim().length > 0, `bestForLabelMy missing for ${style.name}`);
    assert.ok(style.bestForCategories.length > 0, `bestForCategories empty for ${style.name}`);
  }
  assert.equal(usedCategoryIds.size, PROMPT_STYLE_CATEGORIES.length);
});

test('strictly blocks prompt generation when no reference product image is provided', () => {
  const product = makeProduct({ imageUrl: undefined, imageUrls: [] });
  assert.deepEqual(getValidProductReferenceImages(product), []);

  for (const style of READY_MADE_PROMPT_STYLES) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product,
      hasReferenceImage: false,
    });
    assert.equal(res.prompt, null);
    assert.equal(res.blockedReason, 'REFERENCE_IMAGE_REQUIRED');
  }
});

test('filters out SVG placeholder fallback URLs from valid product reference images', () => {
  const product = makeProduct({
    imageUrl: 'data:image/svg+xml;utf8,<svg></svg>',
    imageUrls: ['data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='],
  });
  assert.deepEqual(getValidProductReferenceImages(product), []);
});

test('generates clean single-line reference-preserving prompts for all 20 styles across product categories', () => {
  const categories: Array<ProductItem['category']> = [
    'beauty',
    'gadget',
    'home',
    'fashion',
    'wellness',
    'pet',
  ];

  for (const category of categories) {
    const product = makeProduct({ category, thaiTitle: `Sample ${category}`, clearTitle: { my: category, en: category } });
    for (const style of READY_MADE_PROMPT_STYLES) {
      const res = generateReadyStylePrompt({
        styleId: style.id,
        product,
        hasReferenceImage: true,
      });
      assert.equal(res.blockedReason, null);
      assert.ok(res.prompt, `Expected prompt for ${style.id}`);
      assert.ok(!res.prompt.includes('\n'), `Prompt must be one line for ${style.id}`);
      assert.match(res.prompt, /reference image/i, `Must cite reference image for ${style.id}`);
      assert.match(
        res.prompt,
        /(unchanged|preserv\w+|intact|faithfully|accuracy|without any distortion|untouched)/i,
        `Must preserve original product for ${style.id}`,
      );
    }
  }
});

test('recommends category-appropriate styles for different products', () => {
  const gadgetProduct = makeProduct({
    category: 'gadget',
    thaiTitle: 'หูฟังบลูทูธไร้สาย',
    clearTitle: { my: 'Wireless Earbuds', en: 'Wireless Bluetooth Earbuds' },
    visualTags: ['audio', 'bluetooth'],
  });
  const gadgetProfile = detectProductPromptProfile(gadgetProduct);
  assert.equal(gadgetProfile.profile, 'electronics_gadget');

  const gadgetRecs = getRecommendedPromptStyleIds(gadgetProduct);
  assert.ok(gadgetRecs.includes('futuristic_hologram'));
  assert.ok(gadgetRecs.includes('neon_energy'));

  const perfumeProduct = makeProduct({
    category: 'beauty',
    thaiTitle: 'น้ำหอมผู้หญิง EDP 50ml',
    clearTitle: { my: 'ရေမွှေး EDP', en: 'Luxury Perfume EDP 50ml' },
    visualTags: ['perfume'],
  });
  const perfumeProfile = detectProductPromptProfile(perfumeProduct);
  assert.equal(perfumeProfile.profile, 'fragrance_jewelry');

  const perfumeRecs = getRecommendedPromptStyleIds(perfumeProduct);
  assert.ok(perfumeRecs.includes('cinematic_luxury_reveal'));
  assert.ok(perfumeRecs.includes('golden_particle_luxury'));
});

test('SSR renders generated one-line prompt when product image exists, and blocks with upload gate when missing', () => {
  const withImageHtml = renderToStaticMarkup(
    React.createElement(PromptGeneratorSection, {
      product: makeProduct(),
      copiedKey: null,
      onCopyText: () => {},
    }),
  );

  assert.ok(withImageHtml.includes('data-testid="generated-one-line-prompt"'));
  assert.ok(withImageHtml.includes('data-testid="copy-ready-made-prompt-btn"'));
  assert.ok(withImageHtml.includes('Ready-Made Prompt'));
  assert.ok(withImageHtml.includes('data-testid="ai-custom-generate-btn"'));
  assert.ok(withImageHtml.includes('AI Custom Generate'));
  assert.ok(withImageHtml.includes('All 425 Styles'));
  assert.ok(withImageHtml.includes('All Categories (425)'));
  assert.ok(withImageHtml.includes('AI Creative Freedom'));
  assert.ok(withImageHtml.includes('Comedy &amp; Funny'));
  assert.ok(withImageHtml.includes('Characters &amp; Models'));
  assert.ok(withImageHtml.includes('Character Try-On &amp; In-Use'));
  assert.ok(withImageHtml.includes('Viral TikTok &amp; Hooks'));
  assert.ok(withImageHtml.includes('ASMR &amp; Sensory'));
  assert.ok(withImageHtml.includes('Retro &amp; Film Cinema'));
  assert.ok(withImageHtml.includes('Festive &amp; Cultural'));
  assert.ok(withImageHtml.includes('Giant Billboard Illusion'));
  assert.ok(withImageHtml.includes('Midnight Champagne Countdown'));
  assert.ok(withImageHtml.includes('Outfit Mirror Try-On'));
  assert.ok(withImageHtml.includes('Shoe Step Street Walk'));
  assert.ok(withImageHtml.includes('Jaw-Drop Cartoon Shock'));
  assert.ok(withImageHtml.includes('Comedy Mic-Drop Finale'));
  assert.ok(withImageHtml.includes('Total AI Freestyle'));
  assert.ok(withImageHtml.includes('Unhinged Viral Chaos'));
  assert.ok(withImageHtml.includes('Helicopter Sky Drop FOOH'));
  assert.ok(withImageHtml.includes('Holy-Grail Halo Spotlight'));
  assert.ok(withImageHtml.includes('Crisp Fingernail Tap Macro'));
  assert.ok(withImageHtml.includes('Zen River Stone Spa Stillness'));

  const withoutImageHtml = renderToStaticMarkup(
    React.createElement(PromptGeneratorSection, {
      product: makeProduct({ imageUrl: undefined, imageUrls: [] }),
      copiedKey: null,
      onCopyText: () => {},
    }),
  );

  assert.ok(withoutImageHtml.includes('data-testid="reference-image-required-gate"'));
  assert.ok(!withoutImageHtml.includes('data-testid="generated-one-line-prompt"'));
  assert.ok(!withoutImageHtml.includes('data-testid="ai-custom-generate-btn"'));
  assert.ok(withoutImageHtml.includes('Upload Product Image'));
});

test('server AI style prompt service validates all 425 style IDs, normalizes one-line output, and strictly enforces reference image rule', async () => {
  assert.equal(isValidPromptStyleId('cinematic_luxury_reveal'), true);
  assert.equal(isValidPromptStyleId('velvet_curtain_reveal'), true);
  assert.equal(isValidPromptStyleId('fashion_model_runway_hold'), true);
  assert.equal(isValidPromptStyleId('giant_billboard_illusion'), true);
  assert.equal(isValidPromptStyleId('midnight_champagne_countdown'), true);
  assert.equal(isValidPromptStyleId('outfit_mirror_tryon'), true);
  assert.equal(isValidPromptStyleId('sneaker_step_street_walk'), true);
  assert.equal(isValidPromptStyleId('pet_product_happy_use'), true);
  assert.equal(isValidPromptStyleId('jaw_drop_cartoon_shock'), true);
  assert.equal(isValidPromptStyleId('cat_knocking_off_table_nope'), true);
  assert.equal(isValidPromptStyleId('mic_drop_comedy_finale'), true);
  assert.equal(isValidPromptStyleId('ai_total_freestyle'), true);
  assert.equal(isValidPromptStyleId('ai_unhinged_viral_chaos'), true);
  assert.equal(isValidPromptStyleId('ai_ultimate_surprise_finale'), true);
  assert.equal(isValidPromptStyleId('fooh_helicopter_sky_drop'), true);
  assert.equal(isValidPromptStyleId('tiktok_floating_halo_musthave'), true);
  assert.equal(isValidPromptStyleId('asmr_fingernail_tap_macro'), true);
  assert.equal(isValidPromptStyleId('asmr_moss_stone_spa_stillness'), true);
  assert.equal(isValidPromptStyleId('nonexistent_style'), false);

  assert.equal(
    normalizeOneLinePrompt('"Line one\n  line two\r\nline three"'),
    'Line one line two line three',
  );

  await assert.rejects(
    () =>
      generateCustomStylePromptWithAi({
        product: makeProduct(),
        styleId: 'cinematic_luxury_reveal',
        hasReferenceImage: false,
      }),
    /REFERENCE_IMAGE_REQUIRED/,
  );
});

test('persists and merges all Product Studio generated prompts across reloads, sessions, and backups', async () => {
  const storageModule = await import('../src/lib/storage');
  const map = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (key: string) => (map.has(key) ? map.get(key)! : null),
    setItem: (key: string, value: string) => {
      map.set(key, String(value));
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
    clear: () => {
      map.clear();
    },
  };
  const prevLocalStorage = (globalThis as Record<string, unknown>).localStorage;
  (globalThis as Record<string, unknown>).localStorage = mockLocalStorage;

  try {
    const product = makeProduct({ id: 'prod-persist-1' });

    // 1. Style prompts persist & reload
    storageModule.saveStylePromptForProduct(product.id, 'cinematic_luxury_reveal', {
      prompt: 'Custom luxury reveal prompt using the exact reference image without distortion.',
      fitNoteMy: 'Serum အတွက် သင့်တော်',
      angleLabel: 'Luxury Macro',
      generatedAt: '2026-12-01T10:00:00.000Z',
      customNote: 'sunset glow',
    });

    const reloadedStyles = storageModule.getStylePromptsForProduct(product.id);
    assert.equal(
      reloadedStyles.cinematic_luxury_reveal?.prompt,
      'Custom luxury reveal prompt using the exact reference image without distortion.',
    );

    // 2. Non-destructive merge preserves both local SEO pack and server Visual Production Sheet prompts
    const mergedAnalyses = storageModule.mergeProductAnalysisRecords(
      {
        [product.id]: {
          analyzedAt: '2026-12-01T10:00:00.000Z',
          dataSnapshot: { hasSalesMetrics: true, hasDetails: true, hasSpecs: false, hasComments: false },
          cleanName: { my: 'Serum', en: 'Serum' },
          tiktokSeoPack: {
            id: 'seo-1',
            generatedAt: '2026-12-01T11:00:00.000Z',
            requestedLanguage: 'auto',
            chosenLanguageLabel: { my: 'မြန်မာ', en: 'Myanmar' },
            strategyRationale: { my: 'ok', en: 'ok' },
            titles: ['Title 1'],
            titlesMeaning: { my: 'm', en: 'e' },
            caption: 'Caption 1',
            captionMeaning: { my: 'm', en: 'e' },
            hashtags: { broad: ['#skincare'], niche: ['#serum'], buyerIntent: ['#tiktokshop'] },
            searchKeywords: { primary: ['serum'], longTailQueries: ['vitamin c serum'] },
            algorithmSignals: {
              coverTextOptions: ['Glow'],
              spokenKeywords: ['serum'],
              pinnedComment: 'Link below',
              postingTip: { my: 'tip', en: 'tip' },
            },
          },
          productOverview: { my: '', en: '' },
          salesAndPricingAudit: { my: '', en: '' },
          profitCalculation: { my: '', en: '' },
          silentVideoVerdict: { my: '', en: '' },
          visualAngles: { my: [], en: [] },
          deepDataSpecsAudit: { my: '', en: '' },
          deepDataBuyerAudit: { my: '', en: '' },
          risks: { my: [], en: [] },
          missingDataNotes: { my: [], en: [] },
          decision: 'strong_go',
          bottomLine: { my: '', en: '' },
        },
      },
      {
        [product.id]: {
          analyzedAt: '2026-12-01T10:30:00.000Z',
          dataSnapshot: { hasSalesMetrics: true, hasDetails: true, hasSpecs: false, hasComments: false },
          cleanName: { my: 'Serum', en: 'Serum' },
          currentIdea: {
            id: 'idea-1',
            createdAt: '2026-12-01T10:30:00.000Z',
            productionMode: 'ai_production',
            title: { my: 'Idea', en: 'Idea' },
            creativeAngle: { my: 'Angle', en: 'Angle' },
            targetMyanmarAudience: { my: 'Youth', en: 'Youth' },
            framework: 'PAS',
            awarenessLevel: 'problem_aware',
            ugcFormat: { my: 'UGC', en: 'UGC' },
            recommendedDuration: '20s',
            blueprint: {
              conceptAndStrategy: { my: 'c', en: 'c' },
              audiencePsychology: { my: 'p', en: 'p' },
              hookStrategy: {
                hookType: { my: 'h', en: 'h' },
                visualHook: { my: 'v', en: 'v' },
                verbalHook: { my: 'vb', en: 'vb' },
                textHook: { my: 't', en: 't' },
                extraHooks: { my: [], en: [] },
              },
              videoFlow: {
                bridgeHold: { my: 'b', en: 'b' },
                bodyAndVisualProof: { my: 'bd', en: 'bd' },
                objectionHandling: { my: 'o', en: 'o' },
                closingCta: { my: 'cta', en: 'cta' },
                muteTestNote: { my: 'm', en: 'm' },
              },
              fullSpokenScript: { my: 's', en: 's' },
              productionAndTesting: { my: 'pt', en: 'pt' },
            },
            visualProductionSheet: {
              id: 'sheet-1',
              ideaId: 'idea-1',
              generatedAt: '2026-12-01T10:40:00.000Z',
              referenceImageMode: 'product_reference_attached',
              projectOverview: {
                productSummary: 'Serum',
                targetDurationAndFormat: '9:16 20s',
                visualVibe: 'Clean',
                referenceImageModeLabel: 'Attached',
              },
              anchorSheet: {
                productAnchor: 'Amber bottle',
                subjectAndHandAnchor: 'Hand',
                wardrobeAnchor: 'Casual',
                environmentAndSurfaceAnchor: 'Marble',
                globalLightingAndColorLock: 'Soft daylight',
              },
              shots: [],
              qaStatus: 'PASS',
            },
          },
          productOverview: { my: '', en: '' },
          salesAndPricingAudit: { my: '', en: '' },
          profitCalculation: { my: '', en: '' },
          silentVideoVerdict: { my: '', en: '' },
          visualAngles: { my: [], en: [] },
          deepDataSpecsAudit: { my: '', en: '' },
          deepDataBuyerAudit: { my: '', en: '' },
          risks: { my: [], en: [] },
          missingDataNotes: { my: [], en: [] },
          decision: 'strong_go',
          bottomLine: { my: '', en: '' },
        },
      },
    );

    assert.equal(mergedAnalyses[product.id]?.tiktokSeoPack?.caption, 'Caption 1');
    assert.equal(mergedAnalyses[product.id]?.currentIdea?.visualProductionSheet?.id, 'sheet-1');

    // 3. Studio session persists & restores active product + subpage
    storageModule.saveStudioSession({
      product,
      subpage: 'prompt_generator',
      returnTab: 'rank_board',
      cameFromHistory: false,
      updatedAt: '2026-12-01T11:00:00.000Z',
    });
    const restoredSession = storageModule.loadStudioSession();
    assert.equal(restoredSession?.product.id, product.id);
    assert.equal(restoredSession?.subpage, 'prompt_generator');
    assert.equal(restoredSession?.returnTab, 'rank_board');

    // 4. Backup payload includes stylePromptsCache and parses back cleanly
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-01T11:00:00.000Z', product }],
    });
    assert.ok(backup.stylePromptsCache?.[product.id]?.cinematic_luxury_reveal);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    assert.equal(
      parsedBackup?.stylePromptsCache?.[product.id]?.cinematic_luxury_reveal?.angleLabel,
      'Luxury Macro',
    );

    // 5. SSR renders persisted AI custom prompt separately above the input with icon-only copy button
    const ssrHtml = renderToStaticMarkup(
      React.createElement(PromptGeneratorSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
        savedStylePrompts: reloadedStyles,
      }),
    );
    assert.ok(ssrHtml.includes('data-testid="generated-one-line-prompt"'));
    assert.ok(ssrHtml.includes('data-testid="copy-ready-made-prompt-btn"'));
    assert.ok(ssrHtml.includes('data-testid="generated-ai-custom-prompt"'));
    assert.ok(ssrHtml.includes('data-testid="copy-ai-custom-prompt-btn"'));
    assert.ok(ssrHtml.includes('Custom luxury reveal prompt using the exact reference image'));

    storageModule.clearStudioSession();
    assert.equal(storageModule.loadStudioSession(), null);
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});
