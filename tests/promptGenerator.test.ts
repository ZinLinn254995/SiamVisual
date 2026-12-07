import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  PROMPT_STYLE_CATEGORIES,
  READY_MADE_PROMPT_STYLES,
  detectProductPromptFocus,
  detectProductPromptProfile,
  generateReadyStylePrompt,
  getProductPromptSuggestions,
  getRecommendedPromptStyleIds,
  getValidProductReferenceImages,
  pickRandomPromptCandidate,
} from '../src/lib/promptStyleLibrary';
import {
  PromptGeneratorSection,
  makeCategoryPromptKey,
  resolveCategoryPromptId,
} from '../src/components/PromptGeneratorSection';
import {
  CATEGORY_DIRECTOR_GUIDANCE,
  generateCategoryRandomPromptWithAi,
  generateCustomStylePromptWithAi,
  isValidPromptStyleCategoryId,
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

test('contains all 180 authentic real-person smartphone UGC & psychology effect styles across 11 categories with zero AI effects', () => {
  assert.equal(READY_MADE_PROMPT_STYLES.length, 180);
  assert.equal(PROMPT_STYLE_CATEGORIES.length, 11);
  assert.deepEqual(
    PROMPT_STYLE_CATEGORIES.map((c) => c.id),
    [
      'natural_phone_hooks',
      'raw_phone_ugc',
      'first_person_pov',
      'two_hand_demo',
      'apparel_tryon',
      'psych_zeigarnik_loop',
      'psych_pattern_interrupt',
      'psych_dopamine_reward',
      'psych_motion_parallax',
      'psych_sensory_resonance',
      'psych_micro_story',
    ],
  );
  assert.deepEqual(
    READY_MADE_PROMPT_STYLES.map((s) => s.number),
    Array.from({ length: 180 }, (_, i) => i + 1),
  );

  // Unique IDs and unique names
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.id)).size, 180);
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.name)).size, 180);

  // 5 base categories have 24 each (120) + 6 psychology effect categories have 10 each (60) = 180
  const expectedCounts: Record<string, number> = {
    natural_phone_hooks: 24,
    raw_phone_ugc: 24,
    first_person_pov: 24,
    two_hand_demo: 24,
    apparel_tryon: 24,
    psych_zeigarnik_loop: 10,
    psych_pattern_interrupt: 10,
    psych_dopamine_reward: 10,
    psych_motion_parallax: 10,
    psych_sensory_resonance: 10,
    psych_micro_story: 10,
  };
  for (const category of PROMPT_STYLE_CATEGORIES) {
    const catCount = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === category.id).length;
    assert.equal(
      catCount,
      expectedCounts[category.id],
      `Expected ${category.id} to have ${expectedCounts[category.id]} styles`,
    );
  }

  // Every style belongs to one of the 11 authentic categories and has complete Burmese metadata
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

  // Key authentic smartphone UGC & psychology effect anchor styles preserved across all 11 categories
  const ids = new Set(READY_MADE_PROMPT_STYLES.map((s) => s.id));
  assert.ok(ids.has('nph_pocket_pull_daylight_hook'));
  assert.ok(ids.has('nph_tote_bag_find_hook'));
  assert.ok(ids.has('rph_handheld_bed_daylight_clip'));
  assert.ok(ids.has('pvd_sidewalk_walk_phone_clip'));
  assert.ok(ids.has('pov_eye_level_pickup_desk'));
  assert.ok(ids.has('thl_sunlit_window_ugc_hold'));
  assert.ok(ids.has('unb_bed_poly_mailer_scissors'));
  assert.ok(ids.has('asmr_phone_mic_wood_tap'));
  assert.ok(ids.has('mnd_mirror_360_turn'));
  assert.ok(ids.has('wnd_mirror_graceful_turn'));
  assert.ok(ids.has('garment_bedroom_hanger_daylight'));
  assert.ok(ids.has('zeig_shadow_to_window_emerge'));
  assert.ok(ids.has('pint_blur_to_tap_focus_snap'));
  assert.ok(ids.has('dopa_hand_back_smooth_payoff'));
  assert.ok(ids.has('para_slow_pullback_past_mug'));
  assert.ok(ids.has('sens_morning_curtain_linen_calm'));
  assert.ok(ids.has('msto_sunlight_tilt_texture_show'));

  // Strict Anti-AI-Effect & Zero-Commercial-Studio Guard across ALL 120 styles
  const BANNED_AI_EFFECT_REGEX =
    /\b(cinematic|commercial|studio spotlight|floating particles|levitating|ghost mannequin|hologram|pedestal|plinth|luxury salon|runway|orbiting|vfx|3d render|magic burst|slow-mo splash|sparkling trails)\b/i;
  const AUTHENTIC_PHONE_CUE_REGEX =
    /(smartphone|phone|handheld|propped|first-person|POV|bedroom|mirror|desk|kitchen|window|daylight|real person|human hand|natural)/i;
  const sampleProduct = makeProduct();
  for (const style of READY_MADE_PROMPT_STYLES) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: sampleProduct,
      hasReferenceImage: true,
    });
    assert.ok(res.prompt, `Expected prompt for ${style.id}`);
    assert.equal(
      BANNED_AI_EFFECT_REGEX.test(res.prompt),
      false,
      `Found banned AI-effect/commercial term in ${style.id}: ${res.prompt}`,
    );
    assert.match(
      res.prompt,
      AUTHENTIC_PHONE_CUE_REGEX,
      `Expected natural smartphone/real-life filming cue in ${style.id}`,
    );
  }

  // Every Men's & Women's Neck-Down Try-On prompt enforces faceless/neck-down framing
  const neckDownStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) => s.styleCategory === 'apparel_tryon' && (/^mnd_/i.test(s.id) || /^wnd_/i.test(s.id)),
  );
  assert.equal(neckDownStyles.length, 20);
  const fashionSample = makeProduct({ category: 'fashion', clearTitle: { my: 'အင်္ကျီ', en: 'Shirt' } });
  for (const style of neckDownStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: fashionSample,
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /(faceless|neck-down|no face|cropped strictly below|below the chin|below the neck|below the jawline|below the collarbone|lower-body|waist down)/i,
      `Expected neck-down/faceless framing in ${style.id}`,
    );
  }

  // Every First-Person POV style enforces POV perspective
  const povStyles = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === 'first_person_pov');
  assert.equal(povStyles.length, 24);
  for (const style of povStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(res.prompt, /\b(first-person POV|POV|first-person)\b/i, `Expected POV framing in ${style.id}`);
  }

  // Every Raw Phone UGC style enforces natural smartphone filming
  const rawPhoneStyles = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === 'raw_phone_ugc');
  assert.equal(rawPhoneStyles.length, 24);
  for (const style of rawPhoneStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /(smartphone|phone-camera|shot-on-phone|phone camera|phone lens|phone focus|handheld phone|propped phone)/i,
      `Expected smartphone filming cue in ${style.id}`,
    );
  }

  // Every Natural Phone Hook style enforces smartphone opening-hook framing
  const hookStyles = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === 'natural_phone_hooks');
  assert.equal(hookStyles.length, 24);
  for (const style of hookStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(res.prompt, /\b(hook|opening|smartphone|phone)\b/i, `Expected opening hook cue in ${style.id}`);
  }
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
  assert.ok(gadgetRecs.length > 0);
  const byId = new Map(READY_MADE_PROMPT_STYLES.map((s) => [s.id, s]));
  assert.ok(gadgetRecs.every((id) => byId.get(id)?.styleCategory !== 'apparel_tryon'));

  const perfumeProduct = makeProduct({
    category: 'beauty',
    thaiTitle: 'น้ำหอมผู้หญิง EDP 50ml',
    clearTitle: { my: 'ရေမွှေး EDP', en: 'Luxury Perfume EDP 50ml' },
    visualTags: ['perfume'],
  });
  const perfumeProfile = detectProductPromptProfile(perfumeProduct);
  assert.equal(perfumeProfile.profile, 'fragrance_jewelry');

  const perfumeRecs = getRecommendedPromptStyleIds(perfumeProduct);
  assert.ok(perfumeRecs.length > 0);
  assert.ok(perfumeRecs.every((id) => byId.get(id)?.styleCategory !== 'apparel_tryon'));
});

test('generates diversified product-matched prompt suggestions across clothing, skincare, and gadget products', () => {
  const dressProduct = makeProduct({
    id: 'prod-dress-1',
    category: 'fashion',
    thaiTitle: 'ชุดเดรสผ้าลินินผู้หญิง แขนสั้น สไตล์เกาหลี',
    clearTitle: { my: 'ကိုရီးယားစတိုင် Linen ဂါဝန်', en: 'Korean Linen Summer Dress' },
    whatItIs: { my: 'ပေါ့ပါးသော Linen ဂါဝန်', en: 'Breathable linen summer dress' },
    visualTags: ['dress', 'linen', 'fashion'],
  });

  const dressFocus = detectProductPromptFocus(dressProduct);
  assert.equal(dressFocus.subtype, 'clothing_apparel');

  const dressSuggestions = getProductPromptSuggestions(dressProduct, 18);
  assert.equal(dressSuggestions.length, 18);
  assert.equal(new Set(dressSuggestions.map((s) => s.style.id)).size, 18);

  const dressTop6Categories = new Set(dressSuggestions.slice(0, 6).map((s) => s.style.styleCategory));
  assert.ok(
    dressTop6Categories.has('apparel_tryon'),
    'Expected apparel_tryon in top 6 dress suggestions',
  );
  assert.ok(dressTop6Categories.size >= 4, 'Expected diverse creative angles in top 6');
  // Women's dress must never receive men's neck-down styles
  assert.ok(dressSuggestions.every((item) => !/^mnd_/i.test(item.style.id)));
  for (const item of dressSuggestions) {
    assert.ok(item.reasonMy.trim().length > 0);
  }

  // Deterministic across repeated calls (safe for SSR + hydration)
  assert.deepEqual(
    getProductPromptSuggestions(dressProduct, 18).map((s) => s.style.id),
    dressSuggestions.map((s) => s.style.id),
  );

  // Skincare serum product
  const serumProduct = makeProduct({ id: 'prod-serum-2' });
  assert.equal(detectProductPromptFocus(serumProduct).subtype, 'skincare_makeup');
  const serumSuggestions = getProductPromptSuggestions(serumProduct, 12);
  const serumTop6Categories = new Set(serumSuggestions.slice(0, 6).map((s) => s.style.styleCategory));
  assert.ok(serumTop6Categories.has('two_hand_demo') || serumTop6Categories.has('raw_phone_ugc'));
  assert.ok(serumSuggestions.every((s) => s.style.styleCategory !== 'apparel_tryon'));

  // Tech gadget earbuds product
  const gadgetProduct = makeProduct({
    id: 'prod-gadget-3',
    category: 'gadget',
    thaiTitle: 'หูฟังบลูทูธไร้สาย ตัดเสียงรบกวน',
    clearTitle: { my: 'Wireless Earbuds', en: 'Wireless Bluetooth ANC Earbuds' },
    visualTags: ['earbuds', 'bluetooth', 'gadget'],
  });
  assert.equal(detectProductPromptFocus(gadgetProduct).subtype, 'tech_gadget');
  const gadgetSuggestions = getProductPromptSuggestions(gadgetProduct, 12);
  const gadgetTop6Categories = new Set(gadgetSuggestions.slice(0, 6).map((s) => s.style.styleCategory));
  assert.ok(gadgetTop6Categories.has('two_hand_demo'));
  assert.ok(gadgetTop6Categories.has('first_person_pov'));
  assert.ok(gadgetSuggestions.every((s) => s.style.styleCategory !== 'apparel_tryon'));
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
  assert.ok(withImageHtml.includes('data-testid="random-prompt-copy-btn"'));
  assert.ok(withImageHtml.includes('Random Prompt Copy'));
  assert.ok(withImageHtml.includes('data-testid="product-prompt-suggestions"'));
  assert.ok(withImageHtml.includes('Prompt Suggestions'));
  assert.ok(withImageHtml.includes('data-testid="refresh-prompt-stage-visual_hook"'));
  assert.ok(withImageHtml.includes('data-testid="refresh-prompt-stage-action"'));
  assert.ok(withImageHtml.includes('data-testid="refresh-prompt-stage-beauty"'));
  assert.ok(withImageHtml.includes('1/32'));
  assert.ok(withImageHtml.includes('Ready-Made Prompt'));
  assert.ok(withImageHtml.includes('data-testid="ai-custom-generate-btn"'));
  assert.ok(withImageHtml.includes('AI Custom Generate'));
  assert.ok(withImageHtml.includes('Ready-Made Prompt Styles (180)'));
  assert.ok(withImageHtml.includes('All Categories (180)'));
  assert.ok(!withImageHtml.includes('Best for This Product'));
  assert.ok(!withImageHtml.includes('Best match for this product'));
  assert.ok(withImageHtml.includes('Natural Phone Hooks (0-3s)'));
  assert.ok(withImageHtml.includes('Home &amp; Daily Phone Clips'));
  assert.ok(withImageHtml.includes('Natural First-Person POV'));
  assert.ok(withImageHtml.includes('Hands-On Demo, Unboxing &amp; ASMR'));
  assert.ok(withImageHtml.includes('Mirror Apparel Try-On (Neck-Down)'));
  assert.ok(withImageHtml.includes('Zeigarnik Open-Loop'));
  assert.ok(withImageHtml.includes('Pattern Interrupt'));
  assert.ok(withImageHtml.includes('Dopamine Reward Reveal'));
  assert.ok(withImageHtml.includes('Motion Parallax &amp; Depth'));
  assert.ok(withImageHtml.includes('Sensory &amp; Calm Resonance'));
  assert.ok(withImageHtml.includes('Micro-Story (Cause &amp; Effect)'));
  assert.ok(withImageHtml.includes('Jacket Pocket Pull-Out Hook'));
  assert.ok(withImageHtml.includes('Raw Phone Bedside Daylight Clip'));
  assert.ok(withImageHtml.includes('POV Desk Pick-Up &amp; Close Look'));
  assert.ok(withImageHtml.includes('Sunlit Window Two-Hand Hold'));
  assert.ok(withImageHtml.includes('Men&#x27;s Bedroom Mirror Neck-Down Turn'));
  assert.ok(withImageHtml.includes('Women&#x27;s Bedroom Mirror Neck-Down Turn'));
  assert.ok(withImageHtml.includes('Shadow-to-Daylight Slow Emerge'));
  assert.ok(withImageHtml.includes('Out-of-Focus Tap-to-Sharp Snap'));
  assert.ok(withImageHtml.includes('Back-of-Hand Smooth Texture Payoff'));
  assert.ok(withImageHtml.includes('Slow Pull-Back Past Morning Mug'));
  assert.ok(withImageHtml.includes('Morning Sunlight on Clean Linen'));
  assert.ok(withImageHtml.includes('Sunlight Tilt Reveals True Surface'));
  assert.ok(!withImageHtml.includes('Cinematic Luxury Reveal'));
  assert.ok(!withImageHtml.includes('Studio Spotlight'));

  const withoutImageHtml = renderToStaticMarkup(
    React.createElement(PromptGeneratorSection, {
      product: makeProduct({ imageUrl: undefined, imageUrls: [] }),
      copiedKey: null,
      onCopyText: () => {},
    }),
  );

  assert.ok(withoutImageHtml.includes('data-testid="reference-image-required-gate"'));
  assert.ok(!withoutImageHtml.includes('data-testid="generated-one-line-prompt"'));
  assert.ok(!withoutImageHtml.includes('data-testid="random-prompt-copy-btn"'));
  assert.ok(!withoutImageHtml.includes('data-testid="ai-custom-generate-btn"'));
  assert.ok(withoutImageHtml.includes('Upload Product Image'));
});

test('pickRandomPromptCandidate samples across all 1100 ready-made styles and saved AI prompts while respecting reference image gate', () => {
  const product = makeProduct();

  // Blocked when no reference image
  assert.equal(
    pickRandomPromptCandidate({
      product,
      hasReferenceImage: false,
    }),
    null,
  );

  // Picks from ready-made pool and excludes previous key
  const firstPick = pickRandomPromptCandidate({
    product,
    hasReferenceImage: true,
    randomFn: () => 0,
  });
  assert.ok(firstPick);
  assert.equal(firstPick.source, 'ready');
  assert.equal(firstPick.styleNumber, 1);
  assert.match(firstPick.prompt, /reference image/i);

  const secondPick = pickRandomPromptCandidate({
    product,
    hasReferenceImage: true,
    excludeKey: firstPick.key,
    randomFn: () => 0,
  });
  assert.ok(secondPick);
  assert.notEqual(secondPick.key, firstPick.key);
  assert.equal(secondPick.styleNumber, 2);

  // Includes saved AI custom prompts in the random pool
  const aiPick = pickRandomPromptCandidate({
    product,
    hasReferenceImage: true,
    savedAiPrompts: [
      {
        styleId: 'rph_handheld_bed_daylight_clip',
        versionId: 'ai-v1',
        prompt: 'Saved AI random prompt preserving the exact product from the reference image unchanged.',
        angleLabel: 'Window Daylight Hold',
      },
    ],
    randomFn: () => 0.999999,
  });
  assert.ok(aiPick);
  assert.equal(aiPick.source, 'ai');
  assert.equal(aiPick.versionId, 'ai-v1');
  assert.equal(
    aiPick.prompt,
    'Saved AI random prompt preserving the exact product from the reference image unchanged.',
  );
});

test('server AI style prompt service validates all 180 authentic smartphone UGC & psychology style IDs, rejects pruned AI-effect/commercial IDs, normalizes one-line output, and strictly enforces reference image rule', async () => {
  assert.equal(isValidPromptStyleId('nph_pocket_pull_daylight_hook'), true);
  assert.equal(isValidPromptStyleId('rph_handheld_bed_daylight_clip'), true);
  assert.equal(isValidPromptStyleId('pvd_sidewalk_walk_phone_clip'), true);
  assert.equal(isValidPromptStyleId('pov_eye_level_pickup_desk'), true);
  assert.equal(isValidPromptStyleId('thl_sunlit_window_ugc_hold'), true);
  assert.equal(isValidPromptStyleId('unb_bed_poly_mailer_scissors'), true);
  assert.equal(isValidPromptStyleId('asmr_phone_mic_wood_tap'), true);
  assert.equal(isValidPromptStyleId('mnd_mirror_360_turn'), true);
  assert.equal(isValidPromptStyleId('wnd_mirror_graceful_turn'), true);
  assert.equal(isValidPromptStyleId('garment_bedroom_hanger_daylight'), true);
  assert.equal(isValidPromptStyleId('zeig_shadow_to_window_emerge'), true);
  assert.equal(isValidPromptStyleId('pint_blur_to_tap_focus_snap'), true);
  assert.equal(isValidPromptStyleId('dopa_hand_back_smooth_payoff'), true);
  assert.equal(isValidPromptStyleId('para_slow_pullback_past_mug'), true);
  assert.equal(isValidPromptStyleId('sens_morning_curtain_linen_calm'), true);
  assert.equal(isValidPromptStyleId('msto_sunlight_tilt_texture_show'), true);

  // Pruned commercial / AI-effect / studio / ghost-mannequin IDs are rejected
  assert.equal(isValidPromptStyleId('cinematic_luxury_reveal'), false);
  assert.equal(isValidPromptStyleId('studio_spotlight'), false);
  assert.equal(isValidPromptStyleId('dynamic_camera_orbit'), false);
  assert.equal(isValidPromptStyleId('garment_ghost_mannequin_360'), false);
  assert.equal(isValidPromptStyleId('hss_crash_zoom_macro_hook'), false);
  assert.equal(isValidPromptStyleId('ths_white_backdrop_cradle'), false);
  assert.equal(isValidPromptStyleId('nonexistent_style'), false);

  assert.equal(
    normalizeOneLinePrompt('"Line one\n  line two\r\nline three"'),
    'Line one line two line three',
  );

  await assert.rejects(
    () =>
      generateCustomStylePromptWithAi({
        product: makeProduct(),
        styleId: 'rph_handheld_bed_daylight_clip',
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
    storageModule.saveStylePromptForProduct(product.id, 'rph_handheld_bed_daylight_clip', {
      prompt: 'Custom handheld smartphone prompt using the exact reference image without distortion.',
      fitNoteMy: 'Serum အတွက် သင့်တော်',
      angleLabel: 'Window Daylight Hold',
      generatedAt: '2026-12-01T10:00:00.000Z',
      customNote: 'morning window light',
    });

    const reloadedStyles = storageModule.getStylePromptsForProduct(product.id);
    assert.equal(
      reloadedStyles.rph_handheld_bed_daylight_clip?.prompt,
      'Custom handheld smartphone prompt using the exact reference image without distortion.',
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
    assert.ok(backup.stylePromptsCache?.[product.id]?.rph_handheld_bed_daylight_clip);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    assert.equal(
      parsedBackup?.stylePromptsCache?.[product.id]?.rph_handheld_bed_daylight_clip?.angleLabel,
      'Window Daylight Hold',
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
    assert.ok(ssrHtml.includes('Custom handheld smartphone prompt using the exact reference image'));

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

test('auto-saves and preserves all older AI generations without overwriting across style prompts, ideas, visual sheets, and SEO packs', async () => {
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
    const product = makeProduct({ id: 'prod-autosave-multi-1' });

    // 1. Regenerating AI Custom Prompt for the same style keeps both old and new versions
    storageModule.saveStylePromptForProduct(product.id, 'rph_handheld_bed_daylight_clip', {
      id: 'sp-v1',
      prompt: 'Version 1 natural daylight smartphone prompt using the exact reference image.',
      fitNoteMy: 'ပထမ Version',
      angleLabel: 'Daylight V1',
      generatedAt: '2026-12-01T10:00:00.000Z',
    });
    storageModule.saveStylePromptForProduct(product.id, 'rph_handheld_bed_daylight_clip', {
      id: 'sp-v2',
      prompt: 'Version 2 bedroom desk phone clip prompt using the exact reference image.',
      fitNoteMy: 'ဒုတိယ Version',
      angleLabel: 'Daylight V2',
      generatedAt: '2026-12-01T11:00:00.000Z',
    });

    const savedMap = storageModule.getStylePromptsForProduct(product.id);
    const versions = storageModule.getStylePromptVersions(savedMap.rph_handheld_bed_daylight_clip);
    assert.equal(versions.length, 2);
    assert.equal(versions[0].id, 'sp-v2');
    assert.equal(versions[1].id, 'sp-v1');

    // Survives backup export & import with full previousVersions intact
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-01T11:00:00.000Z', product }],
    });
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const backupVersions = storageModule.getStylePromptVersions(
      parsedBackup?.stylePromptsCache?.[product.id]?.rph_handheld_bed_daylight_clip,
    );
    assert.equal(backupVersions.length, 2);
    assert.equal(backupVersions[1].prompt, 'Version 1 natural daylight smartphone prompt using the exact reference image.');

    // SSR renders both the multi-version bar and the saved AI prompts summary strip
    const ssrHtml = renderToStaticMarkup(
      React.createElement(PromptGeneratorSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
        savedStylePrompts: savedMap,
      }),
    );
    assert.ok(ssrHtml.includes('data-testid="ai-style-prompt-versions-bar"'));
    assert.ok(ssrHtml.includes('data-testid="saved-ai-prompts-summary"'));

    // Deleting one version removes only that version and promotes/keeps the remaining one
    const afterDelete = storageModule.deleteStylePromptVersionForProduct(
      product.id,
      'rph_handheld_bed_daylight_clip',
      'sp-v2',
    );
    const remainingVersions = storageModule.getStylePromptVersions(
      afterDelete.rph_handheld_bed_daylight_clip,
    );
    assert.equal(remainingVersions.length, 1);
    assert.equal(remainingVersions[0].id, 'sp-v1');

    // 2. Merging analyses preserves multiple savedIdeas (including prior currentIdea), visual sheets, and SEO packs
    const baseSheet = (id: string, generatedAt: string) => ({
      id,
      ideaId: 'idea-shared',
      generatedAt,
      referenceImageMode: 'product_reference_attached' as const,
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
      qaStatus: 'PASS' as const,
    });

    const baseIdea = (id: string, createdAt: string, sheetId: string) => ({
      id,
      createdAt,
      productionMode: 'ai_production' as const,
      title: { my: `Idea ${id}`, en: `Idea ${id}` },
      creativeAngle: { my: 'Angle', en: 'Angle' },
      targetMyanmarAudience: { my: 'Youth', en: 'Youth' },
      framework: 'PAS' as const,
      awarenessLevel: 'problem_aware' as const,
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
      visualProductionSheet: baseSheet(sheetId, createdAt),
    });

    const baseSeo = (id: string, generatedAt: string) => ({
      id,
      generatedAt,
      requestedLanguage: 'auto' as const,
      chosenLanguageLabel: { my: 'မြန်မာ', en: 'Myanmar' },
      strategyRationale: { my: 'ok', en: 'ok' },
      titles: [`Title ${id}`],
      titlesMeaning: { my: 'm', en: 'e' },
      caption: `Caption ${id}`,
      captionMeaning: { my: 'm', en: 'e' },
      hashtags: { broad: ['#skincare'], niche: ['#serum'], buyerIntent: ['#tiktokshop'] },
      searchKeywords: { primary: ['serum'], longTailQueries: ['vitamin c serum'] },
      algorithmSignals: {
        coverTextOptions: ['Glow'],
        spokenKeywords: ['serum'],
        pinnedComment: 'Link below',
        postingTip: { my: 'tip', en: 'tip' },
      },
    });

    const baseAnalysisShell = {
      dataSnapshot: { hasSalesMetrics: true, hasDetails: true, hasSpecs: false, hasComments: false },
      cleanName: { my: 'Serum', en: 'Serum' },
      productOverview: { my: '', en: '' },
      salesAndPricingAudit: { my: '', en: '' },
      profitCalculation: { my: '', en: '' },
      silentVideoVerdict: { my: '', en: '' },
      visualAngles: { my: [], en: [] },
      deepDataSpecsAudit: { my: '', en: '' },
      deepDataBuyerAudit: { my: '', en: '' },
      risks: { my: [], en: [] },
      missingDataNotes: { my: [], en: [] },
      decision: 'strong_go' as const,
      bottomLine: { my: '', en: '' },
    };

    const merged = storageModule.mergeProductAnalysisRecords(
      {
        [product.id]: {
          ...baseAnalysisShell,
          analyzedAt: '2026-12-01T10:00:00.000Z',
          currentIdea: baseIdea('idea-shared', '2026-12-01T10:00:00.000Z', 'sheet-v1'),
          savedIdeas: [baseIdea('idea-older', '2026-12-01T09:00:00.000Z', 'sheet-old')],
          tiktokSeoPack: baseSeo('seo-v1', '2026-12-01T10:00:00.000Z'),
        },
      },
      {
        [product.id]: {
          ...baseAnalysisShell,
          analyzedAt: '2026-12-01T12:00:00.000Z',
          currentIdea: baseIdea('idea-shared', '2026-12-01T12:00:00.000Z', 'sheet-v2'),
          savedIdeas: [baseIdea('idea-newer', '2026-12-01T11:00:00.000Z', 'sheet-new')],
          tiktokSeoPack: baseSeo('seo-v2', '2026-12-01T12:00:00.000Z'),
        },
      },
    );

    const record = merged[product.id]!;
    const mergedSheetVersions = storageModule.getVisualProductionSheetVersions(record.currentIdea);
    assert.deepEqual(
      mergedSheetVersions.map((s) => s.id),
      ['sheet-v2', 'sheet-v1'],
    );
    const mergedSeoVersions = storageModule.getSavedSeoPacks(record);
    assert.deepEqual(
      mergedSeoVersions.map((p) => p.id),
      ['seo-v2', 'seo-v1'],
    );
    const savedIdeaIds = (record.savedIdeas || []).map((i) => i.id);
    assert.ok(savedIdeaIds.includes('idea-shared'));
    assert.ok(savedIdeaIds.includes('idea-older'));
    assert.ok(savedIdeaIds.includes('idea-newer'));
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});

test('copyTextToClipboard succeeds via sync execCommand and async Clipboard API fallbacks cleanly', async () => {
  const { copyTextToClipboard } = await import('../src/lib/clipboard');

  // Empty string safely returns false
  assert.equal(await copyTextToClipboard(''), false);

  // Async Clipboard API fallback when DOM is unavailable or execCommand is unavailable
  const prevNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  let writtenText = '';
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText: async (text: string) => {
          writtenText = text;
        },
      },
    },
  });

  try {
    const sample = 'One-line AI prompt preserving the exact product from the reference image unchanged.';
    const ok = await copyTextToClipboard(sample);
    assert.equal(ok, true);
    assert.equal(writtenText, sample);
  } finally {
    if (prevNavigator) {
      Object.defineProperty(globalThis, 'navigator', prevNavigator);
    } else {
      delete (globalThis as Record<string, unknown>).navigator;
    }
  }
});

test('category AI random prompt validator & guidance cover all 11 categories and enforce reference image gate', async () => {
  for (const cat of PROMPT_STYLE_CATEGORIES) {
    assert.equal(isValidPromptStyleCategoryId(cat.id), true, `Expected ${cat.id} to be valid`);
    assert.ok(
      CATEGORY_DIRECTOR_GUIDANCE[cat.id]?.trim().length > 30,
      `Expected non-empty director guidance for ${cat.id}`,
    );
    assert.equal(resolveCategoryPromptId(makeCategoryPromptKey(cat.id)), cat.id);
  }

  assert.match(
    CATEGORY_DIRECTOR_GUIDANCE.apparel_tryon,
    /(neck-down|below the chin|faceless)/i,
  );
  assert.equal(isValidPromptStyleCategoryId('invalid_cat'), false);
  assert.equal(isValidPromptStyleCategoryId('rph_handheld_bed_daylight_clip'), false);
  assert.equal(resolveCategoryPromptId('rph_handheld_bed_daylight_clip'), null);
  assert.equal(resolveCategoryPromptId('cat:unknown_category'), null);

  const product = makeProduct();
  await assert.rejects(
    () =>
      generateCategoryRandomPromptWithAi({
        product,
        categoryId: 'psych_zeigarnik_loop',
        hasReferenceImage: false,
      }),
    /REFERENCE_IMAGE_REQUIRED/,
  );

  await assert.rejects(
    () =>
      generateCategoryRandomPromptWithAi({
        product,
        categoryId: 'not_a_real_category' as never,
        hasReferenceImage: true,
      }),
    /INVALID_PROMPT_CATEGORY/,
  );
});

test('category AI random prompts persist multi-version history & survive backup round-trip cleanly alongside style prompts', async () => {
  const store = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  };

  const prevLocalStorage = (globalThis as Record<string, unknown>).localStorage;
  (globalThis as Record<string, unknown>).localStorage = mockLocalStorage;

  try {
    const storageModule = await import('../src/lib/storage');
    const productId = 'prod-cat-ai-1';
    const catKey = makeCategoryPromptKey('psych_zeigarnik_loop');

    storageModule.saveStylePromptForProduct(productId, catKey, {
      id: 'cp-v1',
      prompt:
        'A casual handheld smartphone clip starting half-shadowed near a bedroom window as real hands slowly reveal the exact product from the reference image unchanged.',
      fitNoteMy: 'Open-loop စတိုင်ဖြင့် ဆွဲဆောင်ပေးထားသည်။',
      angleLabel: 'Shadow Window Loop',
      generatedAt: '2026-12-07T08:00:00.000Z',
    });

    storageModule.saveStylePromptForProduct(productId, catKey, {
      id: 'cp-v2',
      prompt:
        'A propped phone clip over a wooden desk where real fingers pause halfway while peeling open the package around the exact product from the reference image intact.',
      fitNoteMy: 'ဘူးဖွင့်နေတုန်း Open-loop ဖန်တီးပေးထားသည်။',
      angleLabel: 'Half-Open Desk Pause',
      generatedAt: '2026-12-07T08:05:00.000Z',
    });

    const savedMap = storageModule.getStylePromptsForProduct(productId);
    const versions = storageModule.getStylePromptVersions(savedMap[catKey]);
    assert.deepEqual(
      versions.map((v) => v.id),
      ['cp-v2', 'cp-v1'],
    );

    // Backup payload includes category AI random prompts and parses back cleanly
    const backup = storageModule.buildBackupPayload({
      entries: [
        {
          id: `prod_${productId}`,
          savedAt: '2026-12-07T08:05:00.000Z',
          product: makeProduct({ id: productId }),
        },
      ],
    });
    assert.ok(backup.stylePromptsCache?.[productId]?.[catKey]);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const restoredVersions = storageModule.getStylePromptVersions(
      parsedBackup?.stylePromptsCache?.[productId]?.[catKey],
    );
    assert.deepEqual(
      restoredVersions.map((v) => v.id),
      ['cp-v2', 'cp-v1'],
    );

    // Deleting one version preserves the remaining version
    storageModule.deleteStylePromptVersionForProduct(productId, catKey, 'cp-v2');
    const afterDelete = storageModule.getStylePromptVersions(
      storageModule.getStylePromptsForProduct(productId)[catKey],
    );
    assert.deepEqual(
      afterDelete.map((v) => v.id),
      ['cp-v1'],
    );
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});

test('PromptGeneratorSection renders AI Random by Category tab, all 11 category triggers, and hydrated category random prompt output', () => {
  const product = makeProduct();
  const catKey = makeCategoryPromptKey('psych_pattern_interrupt');
  const samplePrompt =
    'A handheld smartphone clip opening slightly blurred before a quick real finger tap snaps focus onto the exact product from the reference image on a sunlit desk, keeping its design and packaging completely unchanged.';

  const html = renderToStaticMarkup(
    React.createElement(PromptGeneratorSection, {
      product,
      copiedKey: null,
      onCopyText: () => {},
      savedStylePrompts: {
        [catKey]: {
          id: 'cp-ssr-1',
          prompt: samplePrompt,
          fitNoteMy: 'Pattern Interrupt ဖြင့် scroll ရပ်စေမည့် prompt ဖြစ်သည်။',
          angleLabel: 'Desk Tap Focus Snap',
          generatedAt: '2026-12-07T09:00:00.000Z',
        },
      },
    }),
  );

  assert.ok(html.includes('data-testid="picker-tab-category-ai"'));
  assert.ok(html.includes(`AI Random by Category (${PROMPT_STYLE_CATEGORIES.length})`));
  assert.ok(html.includes('data-testid="category-ai-random-panel"'));
  assert.ok(html.includes('data-testid="category-ai-generate-btn"'));
  assert.ok(html.includes('data-testid="generated-category-ai-prompt"'));
  assert.ok(html.includes('data-testid="copy-category-ai-prompt-btn"'));
  assert.ok(html.includes('data-testid="category-ai-prompt-versions-bar"'));
  assert.ok(html.includes(samplePrompt));
  assert.ok(html.includes('Desk Tap Focus Snap'));

  for (const cat of PROMPT_STYLE_CATEGORIES) {
    assert.ok(
      html.includes(`data-testid="category-ai-row-${cat.id}"`),
      `Missing category AI row for ${cat.id}`,
    );
    assert.ok(
      html.includes(`data-testid="category-quick-generate-${cat.id}"`),
      `Missing category quick generate button for ${cat.id}`,
    );
  }
});



