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

test('contains all 1700 unique categorized ready-made styles in exact order across 34 categories', () => {
  assert.equal(READY_MADE_PROMPT_STYLES.length, 1700);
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
  assert.equal(READY_MADE_PROMPT_STYLES[425].name, 'Travertine Sunlit Steps');
  assert.equal(READY_MADE_PROMPT_STYLES[459].name, 'Red Carpet Gala Prestige');
  assert.equal(READY_MADE_PROMPT_STYLES[460].name, 'Bolt Robot Snap Zoom');
  assert.equal(READY_MADE_PROMPT_STYLES[494].name, 'Grand Cinema Pullback Finale');
  assert.equal(READY_MADE_PROMPT_STYLES[495].name, 'Emerald Waterfall Mist');
  assert.equal(READY_MADE_PROMPT_STYLES[528].name, 'Radiant Sunrise Horizon Glow');
  assert.equal(READY_MADE_PROMPT_STYLES[529].name, 'Tokyo Neon Crossing Glow');
  assert.equal(READY_MADE_PROMPT_STYLES[564].name, 'Luminous Singularity Ring');
  assert.equal(READY_MADE_PROMPT_STYLES[565].name, 'Bioluminescent Fairy Glade');
  assert.equal(READY_MADE_PROMPT_STYLES[603].name, 'Starlit Mirror Dimension Lake');
  assert.equal(READY_MADE_PROMPT_STYLES[604].name, 'Impasto Oil Brushwork');
  assert.equal(READY_MADE_PROMPT_STYLES[642].name, 'Kinetic Light & Shadow Gallery');
  assert.equal(READY_MADE_PROMPT_STYLES[643].name, 'Kodachrome 60s Sun Gold');
  assert.equal(READY_MADE_PROMPT_STYLES[679].name, 'Golden Age Cinema Marquee');
  assert.equal(READY_MADE_PROMPT_STYLES[680].name, 'Scandi Sunlit Linen Bedroom');
  assert.equal(READY_MADE_PROMPT_STYLES[722].name, 'Aesthetic Travel Packing Lay');
  assert.equal(READY_MADE_PROMPT_STYLES[723].name, 'Thadingyut Festival of Lights');
  assert.equal(READY_MADE_PROMPT_STYLES[760].name, 'Grand Anniversary Fireworks Stage');
  assert.equal(READY_MADE_PROMPT_STYLES[761].name, 'Meteor Impact Crater Reveal');
  assert.equal(READY_MADE_PROMPT_STYLES[799].name, 'Ultimate Grand Finale Crown Reveal');
  assert.equal(READY_MADE_PROMPT_STYLES[800].name, 'Handmade Claymation Studio');
  assert.equal(READY_MADE_PROMPT_STYLES[849].name, 'Stop-Motion Toybox Grand Finale');
  assert.equal(READY_MADE_PROMPT_STYLES[850].name, 'Magnetic Rigid Box Unbox');
  assert.equal(READY_MADE_PROMPT_STYLES[899].name, '5-Star Customer Favorite Showcase');
  assert.equal(READY_MADE_PROMPT_STYLES[900].name, 'Paris Eiffel Haussmann Balcony');
  assert.equal(READY_MADE_PROMPT_STYLES[949].name, 'Rose-Red Carved Canyon Treasury');
  assert.equal(READY_MADE_PROMPT_STYLES[950].name, 'Night Race Pit-Lane Asphalt');
  assert.equal(READY_MADE_PROMPT_STYLES[999].name, 'Hall of Legends #1000 Grand Edition');
  assert.equal(READY_MADE_PROMPT_STYLES[1000].name, 'Paris Fashion Week Catwalk');
  assert.equal(READY_MADE_PROMPT_STYLES[1049].name, 'Global Flagship Campaign Finale');
  assert.equal(READY_MADE_PROMPT_STYLES[1050].name, 'Invisible Ghost Mannequin 360°');
  assert.equal(READY_MADE_PROMPT_STYLES[1099].name, 'Signature Fashion House #1100 Finale');
  assert.equal(READY_MADE_PROMPT_STYLES[1100].name, "Men's Mirror Neck-Down Turn");
  assert.equal(READY_MADE_PROMPT_STYLES[1149].name, "Men's 180° Neck-Down Hero Orbit");
  assert.equal(READY_MADE_PROMPT_STYLES[1150].name, "Women's Mirror Neck-Down Turn");
  assert.equal(READY_MADE_PROMPT_STYLES[1199].name, "Women's 180° Neck-Down Hero Orbit");
  assert.equal(READY_MADE_PROMPT_STYLES[1200].name, 'Apparel Poly Mailer Bed Tear');
  assert.equal(READY_MADE_PROMPT_STYLES[1249].name, 'Viral Apparel Haul Master Unboxing');
  assert.equal(READY_MADE_PROMPT_STYLES[1250].name, 'Magnetic Fashion Box Apparel Unbox');
  assert.equal(READY_MADE_PROMPT_STYLES[1299].name, 'Grand Atelier #1300 Master Unboxing');
  assert.equal(READY_MADE_PROMPT_STYLES[1300].name, 'Two-Hand Clean White Studio Cradle');
  assert.equal(READY_MADE_PROMPT_STYLES[1349].name, 'Studio Master Two-Hand Hero Showcase');
  assert.equal(READY_MADE_PROMPT_STYLES[1350].name, 'Sunlit Window UGC Two-Hand Hold');
  assert.equal(READY_MADE_PROMPT_STYLES[1399].name, 'Viral UGC #1400 Two-Hand Master Showcase');
  assert.equal(READY_MADE_PROMPT_STYLES[1400].name, 'POV Desk Pick-Up & Close Look');
  assert.equal(READY_MADE_PROMPT_STYLES[1449].name, 'Immersive POV #1450 Master Showcase');
  assert.equal(READY_MADE_PROMPT_STYLES[1450].name, 'POV Hand-Wipe Lens Reveal');
  assert.equal(READY_MADE_PROMPT_STYLES[1499].name, 'Grand Milestone #1500 Master Action POV');
  assert.equal(READY_MADE_PROMPT_STYLES[1500].name, 'Raw Phone Bedside Daylight Clip');
  assert.equal(READY_MADE_PROMPT_STYLES[1549].name, 'Authentic Home Phone UGC Master');
  assert.equal(READY_MADE_PROMPT_STYLES[1550].name, 'Raw Phone City Sidewalk Walk Clip');
  assert.equal(READY_MADE_PROMPT_STYLES[1599].name, 'Authentic Daily Phone Vlog #1600 Master');
  assert.equal(READY_MADE_PROMPT_STYLES[1600].name, '0-2s Crash-Zoom Macro Hook');
  assert.equal(READY_MADE_PROMPT_STYLES[1649].name, 'Ultimate 0-2s Scroll-Stopper #1650 Hook');
  assert.equal(READY_MADE_PROMPT_STYLES[1650].name, 'Partial Detail Mystery Hook');
  assert.equal(READY_MADE_PROMPT_STYLES[1699].name, 'Master Curiosity & Problem #1700 Hook');
  assert.deepEqual(
    READY_MADE_PROMPT_STYLES.map((s) => s.number),
    Array.from({ length: 1700 }, (_, i) => i + 1),
  );

  // Unique IDs and unique names
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.id)).size, 1700);
  assert.equal(new Set(READY_MADE_PROMPT_STYLES.map((s) => s.name)).size, 1700);

  // All 34 categories completed at 50 styles each (34 * 50 = 1700)
  for (const category of PROMPT_STYLE_CATEGORIES) {
    const catCount = READY_MADE_PROMPT_STYLES.filter((s) => s.styleCategory === category.id).length;
    assert.equal(catCount, 50, `Expected ${category.id} to have 50 styles`);
  }

  // Every style belongs to one of the 34 defined categories, and every category is populated
  assert.equal(PROMPT_STYLE_CATEGORIES.length, 34);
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

  // Every Men's & Women's Neck-Down Try-On prompt enforces faceless/neck-down framing
  const neckDownStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) => s.styleCategory === 'mens_neckdown_tryon' || s.styleCategory === 'womens_neckdown_tryon',
  );
  assert.equal(neckDownStyles.length, 100);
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

  // Every Apparel Parcel & Luxury Unboxing style explicitly highlights apparel unboxing & packaging
  const apparelUnboxingStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) =>
      s.styleCategory === 'apparel_parcel_unboxing' ||
      s.styleCategory === 'apparel_luxury_unboxing',
  );
  assert.equal(apparelUnboxingStyles.length, 100);
  for (const style of apparelUnboxingStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: fashionSample,
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /(unbox|unboxing|parcel|mailer|pouch|box|garment|tissue|ribbon|bag|sleeve|wrap)/i,
      `Expected apparel unboxing framing in ${style.id}`,
    );
  }

  // Every Two-Hand Showcase style explicitly uses both hands and strictly avoids unboxing/packaging
  const twoHandStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) =>
      s.styleCategory === 'two_hand_studio_showcase' ||
      s.styleCategory === 'two_hand_lifestyle_demo',
  );
  assert.equal(twoHandStyles.length, 100);
  for (const style of twoHandStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /(both hands|two hands|two [a-z- ]+hands|two open palms|two gently cupped hands|left hand.*right hand|one hand.*other hand|left palm.*right palm)/i,
      `Expected two-hand presentation in ${style.id}`,
    );
    assert.doesNotMatch(
      res.prompt,
      /\b(unbox|unboxing|parcel|mailer|shipping box|cardboard box|box cutter|packaging|tear open)\b/i,
      `Did not expect unboxing wording in ${style.id}`,
    );
  }

  // Every First-Person POV & POV Action style explicitly enforces POV perspective
  const povStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) =>
      s.styleCategory === 'first_person_pov_showcase' ||
      s.styleCategory === 'pov_action_cinematic',
  );
  assert.equal(povStyles.length, 100);
  for (const style of povStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /\b(first-person POV|POV)\b/i,
      `Expected first-person POV framing in ${style.id}`,
    );
  }

  // Every Raw Phone UGC & Daily Phone Vlog style explicitly enforces natural smartphone filming
  const rawPhoneStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) =>
      s.styleCategory === 'raw_phone_ugc_home' ||
      s.styleCategory === 'raw_phone_outdoor_daily',
  );
  assert.equal(rawPhoneStyles.length, 100);
  for (const style of rawPhoneStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /(smartphone|phone-camera|shot-on-phone|phone camera|phone lens|phone focus|handheld phone)/i,
      `Expected natural smartphone filming cue in ${style.id}`,
    );
  }

  // Every dedicated Hook style explicitly enforces opening-hook framing
  const dedicatedHookStyles = READY_MADE_PROMPT_STYLES.filter(
    (s) =>
      s.styleCategory === 'hook_scroll_stop_visual' ||
      s.styleCategory === 'hook_curiosity_problem_openers',
  );
  assert.equal(dedicatedHookStyles.length, 100);
  for (const style of dedicatedHookStyles) {
    const res = generateReadyStylePrompt({
      styleId: style.id,
      product: makeProduct(),
      hasReferenceImage: true,
    });
    assert.ok(res.prompt);
    assert.match(
      res.prompt,
      /\bhook\b/i,
      `Expected dedicated opening hook framing in ${style.id}`,
    );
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
    dressTop6Categories.has('fashion_runway_lookbook'),
    'Expected fashion_runway_lookbook in top 6 dress suggestions',
  );
  assert.ok(
    dressTop6Categories.has('apparel_fabric_display'),
    'Expected apparel_fabric_display in top 6 dress suggestions',
  );
  assert.ok(dressTop6Categories.size >= 4, 'Expected diverse creative angles in top 6');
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
  assert.ok(serumTop6Categories.has('asmr_sensory') || serumTop6Categories.has('character_in_use'));
  assert.ok(!serumTop6Categories.has('apparel_fabric_display'));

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
  assert.ok(gadgetTop6Categories.has('futuristic_tech'));
  assert.ok(gadgetTop6Categories.has('unboxing_demo_lab'));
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
  assert.ok(withImageHtml.includes('1/280'));
  assert.ok(withImageHtml.includes('Ready-Made Prompt'));
  assert.ok(withImageHtml.includes('data-testid="ai-custom-generate-btn"'));
  assert.ok(withImageHtml.includes('AI Custom Generate'));
  assert.ok(withImageHtml.includes('Ready-Made Prompt Styles (1700)'));
  assert.ok(withImageHtml.includes('All Categories (1700)'));
  assert.ok(!withImageHtml.includes('Best for This Product'));
  assert.ok(!withImageHtml.includes('Best match for this product'));
  assert.ok(withImageHtml.includes('AI Creative Freedom'));
  assert.ok(withImageHtml.includes('Comedy &amp; Funny'));
  assert.ok(withImageHtml.includes('Characters &amp; Models'));
  assert.ok(withImageHtml.includes('Character Try-On &amp; In-Use'));
  assert.ok(withImageHtml.includes('Viral TikTok &amp; Hooks'));
  assert.ok(withImageHtml.includes('ASMR &amp; Sensory'));
  assert.ok(withImageHtml.includes('Retro &amp; Film Cinema'));
  assert.ok(withImageHtml.includes('Festive &amp; Cultural'));
  assert.ok(withImageHtml.includes('Stop-Motion &amp; 3D Toy Worlds'));
  assert.ok(withImageHtml.includes('Unboxing, Flatlay &amp; Demo Lab'));
  assert.ok(withImageHtml.includes('Architecture &amp; World Landmarks'));
  assert.ok(withImageHtml.includes('Sports, Motorsport &amp; Action'));
  assert.ok(withImageHtml.includes('Fashion Lookbook &amp; Runway'));
  assert.ok(withImageHtml.includes('Apparel Display &amp; Fabric Lab'));
  assert.ok(withImageHtml.includes('Men&#x27;s Neck-Down Try-On'));
  assert.ok(withImageHtml.includes('Women&#x27;s Neck-Down Try-On'));
  assert.ok(withImageHtml.includes('Apparel Parcel &amp; Haul Unboxing'));
  assert.ok(withImageHtml.includes('Boutique &amp; Luxury Apparel Unboxing'));
  assert.ok(withImageHtml.includes('Two-Hand Studio &amp; Detail Showcase'));
  assert.ok(withImageHtml.includes('Two-Hand UGC &amp; Lifestyle Demo'));
  assert.ok(withImageHtml.includes('First-Person POV Showcase'));
  assert.ok(withImageHtml.includes('POV Action, Vlog &amp; Viral Hooks'));
  assert.ok(withImageHtml.includes('Raw Phone UGC &amp; Home Filming'));
  assert.ok(withImageHtml.includes('Phone Vlog &amp; Everyday Outings'));
  assert.ok(withImageHtml.includes('Scroll-Stop Visual Hooks (0-3s)'));
  assert.ok(withImageHtml.includes('Curiosity &amp; Problem Hook Openers'));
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
  assert.ok(withImageHtml.includes('Travertine Sunlit Steps'));
  assert.ok(withImageHtml.includes('Red Carpet Gala Prestige'));
  assert.ok(withImageHtml.includes('Bolt Robot Snap Zoom'));
  assert.ok(withImageHtml.includes('Grand Cinema Pullback Finale'));
  assert.ok(withImageHtml.includes('Emerald Waterfall Mist'));
  assert.ok(withImageHtml.includes('Radiant Sunrise Horizon Glow'));
  assert.ok(withImageHtml.includes('Tokyo Neon Crossing Glow'));
  assert.ok(withImageHtml.includes('Luminous Singularity Ring'));
  assert.ok(withImageHtml.includes('Bioluminescent Fairy Glade'));
  assert.ok(withImageHtml.includes('Starlit Mirror Dimension Lake'));
  assert.ok(withImageHtml.includes('Impasto Oil Brushwork'));
  assert.ok(withImageHtml.includes('Kinetic Light &amp; Shadow Gallery'));
  assert.ok(withImageHtml.includes('Kodachrome 60s Sun Gold'));
  assert.ok(withImageHtml.includes('Golden Age Cinema Marquee'));
  assert.ok(withImageHtml.includes('Scandi Sunlit Linen Bedroom'));
  assert.ok(withImageHtml.includes('Aesthetic Travel Packing Lay'));
  assert.ok(withImageHtml.includes('Thadingyut Festival of Lights'));
  assert.ok(withImageHtml.includes('Grand Anniversary Fireworks Stage'));
  assert.ok(withImageHtml.includes('Meteor Impact Crater Reveal'));
  assert.ok(withImageHtml.includes('Ultimate Grand Finale Crown Reveal'));
  assert.ok(withImageHtml.includes('Handmade Claymation Studio'));
  assert.ok(withImageHtml.includes('Stop-Motion Toybox Grand Finale'));
  assert.ok(withImageHtml.includes('Magnetic Rigid Box Unbox'));
  assert.ok(withImageHtml.includes('5-Star Customer Favorite Showcase'));
  assert.ok(withImageHtml.includes('Paris Eiffel Haussmann Balcony'));
  assert.ok(withImageHtml.includes('Rose-Red Carved Canyon Treasury'));
  assert.ok(withImageHtml.includes('Night Race Pit-Lane Asphalt'));
  assert.ok(withImageHtml.includes('Hall of Legends #1000 Grand Edition'));
  assert.ok(withImageHtml.includes('Paris Fashion Week Catwalk'));
  assert.ok(withImageHtml.includes('Global Flagship Campaign Finale'));
  assert.ok(withImageHtml.includes('Invisible Ghost Mannequin 360°'));
  assert.ok(withImageHtml.includes('Signature Fashion House #1100 Finale'));
  assert.ok(withImageHtml.includes('Men&#x27;s Mirror Neck-Down Turn'));
  assert.ok(withImageHtml.includes('Women&#x27;s 180° Neck-Down Hero Orbit'));
  assert.ok(withImageHtml.includes('Apparel Poly Mailer Bed Tear'));
  assert.ok(withImageHtml.includes('Grand Atelier #1300 Master Unboxing'));
  assert.ok(withImageHtml.includes('Two-Hand Clean White Studio Cradle'));
  assert.ok(withImageHtml.includes('Viral UGC #1400 Two-Hand Master Showcase'));
  assert.ok(withImageHtml.includes('POV Desk Pick-Up &amp; Close Look'));
  assert.ok(withImageHtml.includes('Immersive POV #1450 Master Showcase'));
  assert.ok(withImageHtml.includes('POV Hand-Wipe Lens Reveal'));
  assert.ok(withImageHtml.includes('Grand Milestone #1500 Master Action POV'));
  assert.ok(withImageHtml.includes('Raw Phone Bedside Daylight Clip'));
  assert.ok(withImageHtml.includes('Authentic Daily Phone Vlog #1600 Master'));
  assert.ok(withImageHtml.includes('0-2s Crash-Zoom Macro Hook'));
  assert.ok(withImageHtml.includes('Ultimate 0-2s Scroll-Stopper #1650 Hook'));
  assert.ok(withImageHtml.includes('Partial Detail Mystery Hook'));
  assert.ok(withImageHtml.includes('Master Curiosity &amp; Problem #1700 Hook'));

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
        styleId: 'cinematic_luxury_reveal',
        versionId: 'ai-v1',
        prompt: 'Saved AI random prompt preserving the exact product from the reference image unchanged.',
        angleLabel: 'Luxury AI',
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

test('server AI style prompt service validates all 1700 style IDs, normalizes one-line output, and strictly enforces reference image rule', async () => {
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
  assert.equal(isValidPromptStyleId('lux_travertine_sun_steps'), true);
  assert.equal(isValidPromptStyleId('lux_red_carpet_paparazzi_glow'), true);
  assert.equal(isValidPromptStyleId('cam_bolt_robot_snap_zoom'), true);
  assert.equal(isValidPromptStyleId('cam_epic_pullback_grand_finale'), true);
  assert.equal(isValidPromptStyleId('nat_waterfall_mist_cliff'), true);
  assert.equal(isValidPromptStyleId('nat_solar_flare_horizon_rise'), true);
  assert.equal(isValidPromptStyleId('tech_shibuya_neon_crossing'), true);
  assert.equal(isValidPromptStyleId('tech_singularity_horizon_ring'), true);
  assert.equal(isValidPromptStyleId('mag_glowing_mushroom_glade'), true);
  assert.equal(isValidPromptStyleId('mag_whispering_mirror_lake'), true);
  assert.equal(isValidPromptStyleId('art_impasto_oil_strokes'), true);
  assert.equal(isValidPromptStyleId('art_light_shadow_sculpture'), true);
  assert.equal(isValidPromptStyleId('retro_kodachrome_60s_gold'), true);
  assert.equal(isValidPromptStyleId('retro_golden_age_marquee_finale'), true);
  assert.equal(isValidPromptStyleId('life_scandi_linen_bedroom'), true);
  assert.equal(isValidPromptStyleId('life_weekend_suitcase_packing'), true);
  assert.equal(isValidPromptStyleId('fest_thadingyut_candle_glow'), true);
  assert.equal(isValidPromptStyleId('fest_grand_anniversary_gala'), true);
  assert.equal(isValidPromptStyleId('imp_meteor_crater_landing'), true);
  assert.equal(isValidPromptStyleId('imp_grand_finale_crown_reveal'), true);
  assert.equal(isValidPromptStyleId('anim_claymation_pastel_set'), true);
  assert.equal(isValidPromptStyleId('anim_stopmotion_grand_parade'), true);
  assert.equal(isValidPromptStyleId('demo_magnetic_giftbox_open'), true);
  assert.equal(isValidPromptStyleId('demo_five_star_bestseller_stage'), true);
  assert.equal(isValidPromptStyleId('arch_eiffel_paris_balcony'), true);
  assert.equal(isValidPromptStyleId('arch_petra_sandstone_canyon'), true);
  assert.equal(isValidPromptStyleId('sport_f1_pitlane_night_rain'), true);
  assert.equal(isValidPromptStyleId('sport_legend_1000_champion_crown'), true);
  assert.equal(isValidPromptStyleId('look_paris_fashion_week_catwalk'), true);
  assert.equal(isValidPromptStyleId('look_global_billboard_cover_walk'), true);
  assert.equal(isValidPromptStyleId('garment_ghost_mannequin_360'), true);
  assert.equal(isValidPromptStyleId('garment_signature_1100_atelier'), true);
  assert.equal(isValidPromptStyleId('mnd_mirror_360_turn'), true);
  assert.equal(isValidPromptStyleId('mnd_mens_lookbook_master_orbit'), true);
  assert.equal(isValidPromptStyleId('wnd_mirror_graceful_turn'), true);
  assert.equal(isValidPromptStyleId('wnd_womens_lookbook_master_orbit'), true);
  assert.equal(isValidPromptStyleId('aunb_poly_mailer_tear_bed'), true);
  assert.equal(isValidPromptStyleId('aunb_tiktok_shop_viral_haul_finale'), true);
  assert.equal(isValidPromptStyleId('blux_magnetic_fashion_box_open'), true);
  assert.equal(isValidPromptStyleId('blux_couture_atelier_grand_unboxing'), true);
  assert.equal(isValidPromptStyleId('ths_white_backdrop_cradle'), true);
  assert.equal(isValidPromptStyleId('ths_studio_master_two_hand_finale'), true);
  assert.equal(isValidPromptStyleId('thl_sunlit_window_ugc_hold'), true);
  assert.equal(isValidPromptStyleId('thl_viral_ugc_two_hand_master'), true);
  assert.equal(isValidPromptStyleId('pov_eye_level_pickup_desk'), true);
  assert.equal(isValidPromptStyleId('pov_master_immersive_1450_pov'), true);
  assert.equal(isValidPromptStyleId('pva_lens_hand_wipe_reveal'), true);
  assert.equal(isValidPromptStyleId('pva_grand_milestone_1500_pov'), true);
  assert.equal(isValidPromptStyleId('rph_handheld_bed_daylight_clip'), true);
  assert.equal(isValidPromptStyleId('rph_authentic_home_phone_master'), true);
  assert.equal(isValidPromptStyleId('pvd_sidewalk_walk_phone_clip'), true);
  assert.equal(isValidPromptStyleId('pvd_authentic_outdoor_phone_1600'), true);
  assert.equal(isValidPromptStyleId('hss_crash_zoom_macro_hook'), true);
  assert.equal(isValidPromptStyleId('hss_master_scroll_stop_1650_hook'), true);
  assert.equal(isValidPromptStyleId('hcp_partial_detail_tease_hook'), true);
  assert.equal(isValidPromptStyleId('hcp_master_curiosity_problem_1700_hook'), true);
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
    storageModule.saveStylePromptForProduct(product.id, 'cinematic_luxury_reveal', {
      id: 'sp-v1',
      prompt: 'Version 1 luxury reveal prompt using the exact reference image.',
      fitNoteMy: 'ပထမ Version',
      angleLabel: 'Luxury V1',
      generatedAt: '2026-12-01T10:00:00.000Z',
    });
    storageModule.saveStylePromptForProduct(product.id, 'cinematic_luxury_reveal', {
      id: 'sp-v2',
      prompt: 'Version 2 dramatic velvet reveal prompt using the exact reference image.',
      fitNoteMy: 'ဒုတိယ Version',
      angleLabel: 'Luxury V2',
      generatedAt: '2026-12-01T11:00:00.000Z',
    });

    const savedMap = storageModule.getStylePromptsForProduct(product.id);
    const versions = storageModule.getStylePromptVersions(savedMap.cinematic_luxury_reveal);
    assert.equal(versions.length, 2);
    assert.equal(versions[0].id, 'sp-v2');
    assert.equal(versions[1].id, 'sp-v1');

    // Survives backup export & import with full previousVersions intact
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-01T11:00:00.000Z', product }],
    });
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const backupVersions = storageModule.getStylePromptVersions(
      parsedBackup?.stylePromptsCache?.[product.id]?.cinematic_luxury_reveal,
    );
    assert.equal(backupVersions.length, 2);
    assert.equal(backupVersions[1].prompt, 'Version 1 luxury reveal prompt using the exact reference image.');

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
      'cinematic_luxury_reveal',
      'sp-v2',
    );
    const remainingVersions = storageModule.getStylePromptVersions(
      afterDelete.cinematic_luxury_reveal,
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


