import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  VALID_TTS_VOICE_NAMES,
  VOICEOVER_SCRIPT_STYLES,
  VOICEOVER_STYLE_CATEGORIES,
  getVoiceoverStyleSuggestions,
  isValidVoiceoverDuration,
  isValidVoiceoverStyleId,
} from '../src/lib/voiceoverStyleLibrary';
import { normalizeCleanVoiceoverScript } from '../server/voiceoverScriptService';
import { VoiceoverSection } from '../src/components/VoiceoverSection';
import type { ProductItem } from '../src/types';

function makeProduct(overrides: Partial<ProductItem> = {}): ProductItem {
  return {
    id: 'vo-prod-1',
    thaiTitle: 'ชุดเดรสผ้าลินินผู้หญิง แขนสั้น สไตล์เกาหลี',
    clearTitle: { my: 'ကိုရီးယားစတိုင် Linen ဂါဝန်', en: 'Korean Linen Summer Dress' },
    whatItIs: { my: 'ပေါ့ပါးသော Linen ဂါဝန်', en: 'Breathable linen summer dress' },
    whySilentWorks: { my: 'Visual Demo ကောင်း', en: 'Great visual demo' },
    category: 'fashion',
    categoryLabel: { my: 'အမျိုးသမီးဖက်ရှင်', en: 'Womenswear & Fashion' },
    shopName: 'Seoul Linen TH',
    priceThb: 299,
    commissionRate: 0.15,
    commissionThb: 45,
    imageUrl: 'https://cdn.example.com/dress.jpg',
    imageUrls: ['https://cdn.example.com/dress.jpg'],
    visualTags: ['dress', 'linen', 'fashion'],
    ...overrides,
  };
}

test('contains all 500 unique voiceover styles across 10 categories (50 each in all 10 categories) with valid Google AI Studio TTS presets', () => {
  assert.equal(VOICEOVER_SCRIPT_STYLES.length, 500);
  assert.equal(VOICEOVER_STYLE_CATEGORIES.length, 10);
  assert.equal(new Set(VOICEOVER_SCRIPT_STYLES.map((s) => s.id)).size, 500);
  assert.equal(new Set(VOICEOVER_SCRIPT_STYLES.map((s) => s.name)).size, 500);
  assert.deepEqual(
    VOICEOVER_SCRIPT_STYLES.map((s) => s.number),
    Array.from({ length: 500 }, (_, i) => i + 1),
  );

  for (const cat of VOICEOVER_STYLE_CATEGORIES) {
    const count = VOICEOVER_SCRIPT_STYLES.filter((s) => s.category === cat.id).length;
    assert.equal(count, 50, `Expected 50 voiceover styles in ${cat.id}`);
  }

  for (const style of VOICEOVER_SCRIPT_STYLES) {
    assert.ok(style.descMy.trim().length > 0);
    assert.ok(style.aiDirectionHint.trim().length > 20);
    assert.ok(
      VALID_TTS_VOICE_NAMES.has(style.ttsPreset.voiceName),
      `Invalid default TTS voice on ${style.id}: ${style.ttsPreset.voiceName}`,
    );
    assert.ok(
      VALID_TTS_VOICE_NAMES.has(style.ttsPreset.altVoiceName),
      `Invalid alt TTS voice on ${style.id}: ${style.ttsPreset.altVoiceName}`,
    );
    assert.ok(style.ttsPreset.temperature >= 0.6 && style.ttsPreset.temperature <= 1.5);
  }
});

test('recommends product-matched voiceover styles for clothing, skincare, gadget, and food products', () => {
  const dressSuggestions = getVoiceoverStyleSuggestions(makeProduct(), 6);
  assert.equal(dressSuggestions.length, 6);
  assert.ok(
    dressSuggestions.some(
      (s) => s.style.category === 'fashion_apparel_vo' || s.style.id === 'vo_fashion_styling_pitch',
    ),
  );

  const serumSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-serum-2',
      category: 'beauty',
      categoryLabel: { my: 'အလှကုန်နှင့် အသားအရေ', en: 'Beauty & Personal Care' },
      thaiTitle: 'เซรั่มวิตามินซี 30ml',
      clearTitle: { my: 'Vitamin C Serum', en: 'Vitamin C Facial Serum' },
      whatItIs: { my: 'အသားအရေကြည်လင်စေသော Serum', en: 'Brightening vitamin C facial serum' },
      visualTags: ['serum', 'skincare'],
    }),
    6,
  );
  assert.ok(serumSuggestions.some((s) => s.style.id === 'vo_skincare_glow_texture'));

  const gadgetSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-gadget-3',
      category: 'gadget',
      categoryLabel: { my: 'ဖုန်းနှင့် စမတ်ပစ္စည်း', en: 'Phones & Electronics' },
      thaiTitle: 'หูฟังบลูทูธไร้สาย',
      clearTitle: { my: 'Wireless Earbuds', en: 'Wireless Bluetooth Earbuds' },
      whatItIs: { my: 'Bluetooth နားကြပ်', en: 'Noise-cancelling wireless bluetooth earbuds' },
      visualTags: ['earbuds', 'bluetooth'],
    }),
    6,
  );
  assert.ok(gadgetSuggestions.some((s) => s.style.id === 'vo_tech_gadget_demo'));
  assert.ok(gadgetSuggestions.some((s) => s.style.id === 'vo_audio_sound_immersion'));
  assert.ok(
    gadgetSuggestions.every(
      (s) => s.style.category !== 'beauty_wellness_vo' && s.style.category !== 'fashion_apparel_vo',
    ),
  );

  // Sunscreen gets dedicated sunscreen style; toothpaste does not get topical skincare texture style
  const sunscreenSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-sunscreen-4',
      category: 'beauty',
      categoryLabel: { my: 'အလှကုန်', en: 'Beauty' },
      thaiTitle: 'ครีมกันแดดทาหน้า SPF50+ PA++++ ไม่วอก',
      clearTitle: { my: 'SPF50+ Sunscreen', en: 'SPF50+ Facial Sunscreen' },
      whatItIs: { my: 'နေရောင်ကာခရင်မ်', en: 'Zero white-cast facial sunscreen' },
      visualTags: ['sunscreen', 'spf'],
    }),
    6,
  );
  assert.ok(sunscreenSuggestions.some((s) => s.style.id === 'vo_bw_sunscreen_zero_whitecast'));

  const toothpasteSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-oral-5',
      category: 'beauty',
      categoryLabel: { my: 'အလှကုန်', en: 'Personal Care' },
      thaiTitle: 'ยาสีฟันฟอกฟันขาว ระงับกลิ่นปาก',
      clearTitle: { my: 'Whitening Toothpaste', en: 'Whitening Toothpaste Fresh Breath' },
      whatItIs: { my: 'သွားတိုက်ဆေး', en: 'Fresh breath whitening toothpaste' },
      visualTags: ['toothpaste'],
    }),
    6,
  );
  assert.ok(toothpasteSuggestions.some((s) => s.style.id === 'vo_bw_oral_fresh_smile_ready'));
  assert.ok(!toothpasteSuggestions.some((s) => s.style.id === 'vo_humid_non_sticky'));

  // Cat products get cat style (never dog); dog products get dog style (never cat)
  const catSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-cat-6',
      category: 'pet',
      categoryLabel: { my: 'အိမ်မွေးတိရစ္ဆာန်', en: 'Pet Supplies' },
      thaiTitle: 'กระบะทรายแมว ห้องน้ำแมว เก็บกลิ่น',
      clearTitle: { my: 'Cat Litter Box', en: 'Enclosed Cat Litter Box' },
      whatItIs: { my: 'ကြောင်သဲပုံး', en: 'Odor control cat litter box' },
      visualTags: ['cat', 'litter'],
    }),
    6,
  );
  assert.ok(catSuggestions.some((s) => s.style.id === 'vo_hl_cat_owner_approved_pick'));
  assert.ok(!catSuggestions.some((s) => s.style.id === 'vo_hl_dog_walk_outing_gear'));

  const dogSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-dog-7',
      category: 'pet',
      categoryLabel: { my: 'အိမ်မွေးတိရစ္ဆာန်', en: 'Pet Supplies' },
      thaiTitle: 'สายจูงสุนัข ปลอกคอหมา สะท้อนแสง',
      clearTitle: { my: 'Dog Leash Set', en: 'Reflective Dog Leash & Harness' },
      whatItIs: { my: 'ခွေးလည်ပတ်ကြိုး', en: 'Reflective dog leash and harness' },
      visualTags: ['dog', 'leash'],
    }),
    6,
  );
  assert.ok(dogSuggestions.some((s) => s.style.id === 'vo_hl_dog_walk_outing_gear'));
  assert.ok(!dogSuggestions.some((s) => s.style.id === 'vo_hl_cat_owner_approved_pick'));

  // Thai "ชาร์จ" (rechargeable) mosquito swatter must NOT be misclassified as tea/food
  const mosquitoSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-bug-8',
      category: 'home',
      categoryLabel: { my: 'အိမ်သုံး', en: 'Home' },
      thaiTitle: 'ไม้ตียุงไฟฟ้า ชาร์จแบตได้',
      clearTitle: { my: 'Electric Mosquito Swatter', en: 'Electric Rechargeable Mosquito Swatter' },
      whatItIs: { my: 'ခြင်ရိုက်တံ', en: 'Rechargeable mosquito swatter' },
      visualTags: ['mosquito'],
    }),
    6,
  );
  assert.equal(mosquitoSuggestions[0]?.focus.subtype, 'home_kitchen');
  assert.ok(mosquitoSuggestions.some((s) => s.style.id === 'vo_hl_mosquito_bug_peace_home'));

  // General products must NEVER get pet comedy or wedding gift mismatches
  const generalSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-general-9',
      category: 'other' as ProductItem['category'],
      categoryLabel: { my: 'အထွေထွေ', en: 'General' },
      thaiTitle: 'ของใช้ประจำวันอเนกประสงค์',
      clearTitle: { my: 'Everyday Utility Item', en: 'Everyday Multi-Use Utility Item' },
      whatItIs: { my: 'နေ့စဉ်သုံးပစ္စည်း', en: 'Everyday practical multi-use item' },
      visualTags: [],
    }),
    6,
  );
  assert.ok(!generalSuggestions.some((s) => s.style.id === 'vo_cc_pet_translator_funny_pov'));
  assert.ok(!generalSuggestions.some((s) => s.style.id === 'vo_sg_wedding_couple_home_gift'));

  // Spicy snack must get food craving and NOT cafe drink ritual; matcha drink gets cafe drink ritual
  const snackSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-snack-10',
      category: 'other' as ProductItem['category'],
      categoryLabel: { my: 'အစားအသောက်', en: 'Food & Snack' },
      thaiTitle: 'ขนมขบเคี้ยว ปลาหมึกอบกรอบ รสเผ็ด',
      clearTitle: { my: 'Spicy Squid Snack', en: 'Crispy Spicy Grilled Squid Snack' },
      whatItIs: { my: 'အစပ်ကြွပ်ရွမုန့်', en: 'Crispy spicy squid snack' },
      visualTags: ['snack', 'spicy'],
    }),
    6,
  );
  assert.ok(snackSuggestions.some((s) => s.style.id === 'vo_food_craving_sensory'));
  assert.ok(!snackSuggestions.some((s) => s.style.id === 'vo_cafe_at_home_drink'));

  const matchaSuggestions = getVoiceoverStyleSuggestions(
    makeProduct({
      id: 'vo-matcha-11',
      category: 'other' as ProductItem['category'],
      categoryLabel: { my: 'အဖျော်ယမကာ', en: 'Beverage' },
      thaiTitle: 'มัทฉะลาเต้ ผงชาเขียวญี่ปุ่น ชงเย็น',
      clearTitle: { my: 'Matcha Green Tea Latte', en: 'Japanese Matcha Green Tea Latte Drink' },
      whatItIs: { my: 'မတ်ချာလက်ဖက်ရည်', en: 'Iced matcha green tea latte drink powder' },
      visualTags: ['matcha', 'drink'],
    }),
    6,
  );
  assert.ok(matchaSuggestions.some((s) => s.style.id === 'vo_cafe_at_home_drink'));
});

test('sanitizes clean copy-ready Myanmar voiceover text and validates style/duration inputs', () => {
  const messy =
    '"[0-3s Hook] Speaker 1: **ဒီ Linen ဂါဝန်လေး** (pause) တကယ်ပေါ့ပါးပြီး ဝတ်ရတာအရမ်းအေးတယ်နော်။\n- [10-15s CTA] အောက်က ခြင်းတောင်းလေးထဲ ဝင်ကြည့်လိုက်နော်။"';
  const cleaned = normalizeCleanVoiceoverScript(messy);

  assert.equal(
    cleaned,
    'ဒီ Linen ဂါဝန်လေး တကယ်ပေါ့ပါးပြီး ဝတ်ရတာအရမ်းအေးတယ်နော်။ အောက်က ခြင်းတောင်းလေးထဲ ဝင်ကြည့်လိုက်နော်။',
  );
  assert.ok(!cleaned.includes('['));
  assert.ok(!cleaned.includes('Speaker 1:'));
  assert.ok(!cleaned.includes('**'));

  assert.equal(isValidVoiceoverStyleId('vo_bestie_casual_rec'), true);
  assert.equal(isValidVoiceoverStyleId('vo_ultra_short_7s_punchline'), true);
  assert.equal(isValidVoiceoverStyleId('vo_fabric_breathable_test'), true);
  assert.equal(isValidVoiceoverStyleId('vo_signature_flagship_100'), true);
  assert.equal(isValidVoiceoverStyleId('vo_vh_wish_i_knew_sooner'), true);
  assert.equal(isValidVoiceoverStyleId('vo_vh_viral_hook_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_hr_coffee_table_chat'), true);
  assert.equal(isValidVoiceoverStyleId('vo_hr_trusted_bestie_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_ps_cost_per_day_math'), true);
  assert.equal(isValidVoiceoverStyleId('vo_ps_conversion_closer_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_sa_sunday_reset_vlog'), true);
  assert.equal(isValidVoiceoverStyleId('vo_sa_cinematic_story_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_cc_broke_but_bought_anyway'), true);
  assert.equal(isValidVoiceoverStyleId('vo_cc_comedy_energy_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_fa_petite_tall_fit_win'), true);
  assert.equal(isValidVoiceoverStyleId('vo_fa_fashion_stylist_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_bw_sunscreen_zero_whitecast'), true);
  assert.equal(isValidVoiceoverStyleId('vo_bw_beauty_wellness_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_hl_renter_friendly_no_drill'), true);
  assert.equal(isValidVoiceoverStyleId('vo_hl_home_tech_pets_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_sg_thingyan_water_festival_ready'), true);
  assert.equal(isValidVoiceoverStyleId('vo_sg_seasonal_gifting_master_50'), true);
  assert.equal(isValidVoiceoverStyleId('vo_la_live_pin_basket_callout'), true);
  assert.equal(isValidVoiceoverStyleId('vo_la_grand_500_flagship_master'), true);
  assert.equal(isValidVoiceoverStyleId('invalid_vo_style'), false);
  assert.equal(isValidVoiceoverDuration('short_10s'), true);
  assert.equal(isValidVoiceoverDuration('standard_15s'), true);
  assert.equal(isValidVoiceoverDuration('full_30s'), true);
  assert.equal(isValidVoiceoverDuration('60s'), false);
});

test('SSR renders VoiceoverSection workspace, 100 styles, and saved Google AI Studio TTS script & settings', async () => {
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
    const product = makeProduct({ id: 'vo-ssr-1' });

    // 1. Fresh product renders Generate button, 100-style catalog, and TTS voice preset preview
    const emptyHtml = renderToStaticMarkup(
      React.createElement(VoiceoverSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
      }),
    );

    assert.ok(emptyHtml.includes('data-testid="generate-voiceover-script-btn"'));
    assert.ok(emptyHtml.includes('Generate Voiceover Script'));
    assert.ok(emptyHtml.includes('Voiceover Script Styles (500)'));
    assert.ok(emptyHtml.includes('Fashion &amp; Outfit'));
    assert.ok(emptyHtml.includes('Beauty, Skincare &amp; Wellness'));
    assert.ok(emptyHtml.includes('Home, Kitchen, Tech &amp; Pets'));
    assert.ok(emptyHtml.includes('Seasonal, Payday &amp; Gifting'));
    assert.ok(emptyHtml.includes('Live-Style &amp; Social Proof'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-product-suggestions"'));
    assert.ok(emptyHtml.includes('data-testid="refresh-voiceover-pattern-visual_hook_action_beauty"'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-pattern-suggestions-visual_hook_action_beauty"'));
    assert.ok(!emptyHtml.includes('data-testid="voiceover-pattern-stage-visual_hook"'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-empty-preview"'));
    assert.ok(emptyHtml.includes('Curiosity Cliffhanger Hook'));
    assert.ok(emptyHtml.includes('Fabric Feel &amp; Breathable Test'));
    assert.ok(emptyHtml.includes('Signature Flagship #100 Pitch'));
    assert.ok(emptyHtml.includes('Ultimate 3-Layer Viral Hook #50'));
    assert.ok(emptyHtml.includes('Ultimate Trusted Friend Review #50'));
    assert.ok(emptyHtml.includes('Ultimate Problem-to-Sale Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Aesthetic Story Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Comedy &amp; Energy Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Fashion &amp; OOTD Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Beauty &amp; Glow Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Home, Tech &amp; Pets Master #50'));
    assert.ok(emptyHtml.includes('Ultimate Seasonal &amp; Gift Master #50'));
    assert.ok(emptyHtml.includes('Grand Flagship #500 Masterpiece'));

    // 2. Saved AI voiceover script renders clean copy box + Google AI Studio TTS Expression + Voice Settings
    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_fashion_styling_pitch', {
      styleId: 'vo_fashion_styling_pitch',
      styleName: 'Fashion Styling & Outfit Pitch',
      duration: 'standard_15s',
      scriptMy:
        'ရာသီဥတုပူပူထဲ ဘာဝတ်ရမလဲ စဉ်းစားနေရင် ဒီ Linen ဂါဝန်လေး တစ်ချက်ကြည့်လိုက်ပါဦး။ အထည်သားက ပေါ့ပါးအေးမြပြီး အောက်က ခြင်းတောင်းလေးထဲကနေ ချက်ချင်းမှာလို့ရတယ်နော်။',
      ttsStyleInstruction:
        'Speak in bright, stylish, conversational Myanmar with warm enthusiasm for fabric comfort and effortless styling.',
      suggestedVoiceName: 'Zephyr',
      suggestedVoiceCharacterEn: 'Bright & Friendly',
      suggestedVoiceReasonMy: 'ဖက်ရှင်နှင့် နေ့စဉ်ဝတ်စုံအတွက် ကြည်လင်သွက်လက်သောအသံ ဖြစ်ပါသည်။',
      alternativeVoiceName: 'Leda',
      alternativeVoiceCharacterEn: 'Youthful & Expressive',
      suggestedTemperature: 1.0,
      expressionNotesMy: 'အစပိုင်း ဖော်ရွေသွက်လက်စွာ ဖွင့်ပြီး အလယ်ပိုင်း အထည်သားခံစားချက် ပေါ်လွင်စေရန်',
      estimatedSeconds: 15,
      generatedAt: '2026-12-02T10:00:00.000Z',
    });

    storageModule.saveVoiceoverUiState(product.id, {
      selectedStyleId: 'vo_fashion_styling_pitch',
      duration: 'standard_15s',
      includePrice: true,
    });

    const populatedHtml = renderToStaticMarkup(
      React.createElement(VoiceoverSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
      }),
    );

    assert.ok(populatedHtml.includes('data-testid="generated-voiceover-script"'));
    assert.ok(populatedHtml.includes('data-testid="copy-voiceover-script-btn"'));
    assert.ok(populatedHtml.includes('data-testid="generated-tts-style-instruction"'));
    assert.ok(populatedHtml.includes('data-testid="copy-tts-expression-btn"'));
    assert.ok(populatedHtml.includes('data-testid="tts-voice-settings-panel"'));
    assert.ok(populatedHtml.includes('Zephyr'));
    assert.ok(populatedHtml.includes('Temp 1.0'));
    assert.ok(populatedHtml.includes('Regenerate Voiceover Script'));
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});

test('auto-saves and preserves all older voiceover scripts without overwriting across regenerations, backups, and SSR', async () => {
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
    const product = makeProduct({ id: 'vo-multi-version-1' });

    // Save two generations for the same style
    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_fashion_styling_pitch', {
      id: 'vo-v1',
      styleId: 'vo_fashion_styling_pitch',
      styleName: 'Fashion Styling & Outfit Pitch',
      duration: 'standard_15s',
      scriptMy: 'ပထမ Script ဗားရှင်း။ Linen ဂါဝန်လေး ပေါ့ပါးအေးမြတယ်။',
      ttsStyleInstruction: 'Warm friendly Myanmar tone v1.',
      suggestedVoiceName: 'Zephyr',
      suggestedVoiceCharacterEn: 'Bright & Friendly',
      suggestedVoiceReasonMy: 'ဖက်ရှင်အတွက် သင့်တော်',
      alternativeVoiceName: 'Leda',
      alternativeVoiceCharacterEn: 'Youthful & Expressive',
      suggestedTemperature: 1.0,
      expressionNotesMy: 'ဖော်ရွေသွက်လက်',
      estimatedSeconds: 15,
      generatedAt: '2026-12-02T10:00:00.000Z',
    });

    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_fashion_styling_pitch', {
      id: 'vo-v2',
      styleId: 'vo_fashion_styling_pitch',
      styleName: 'Fashion Styling & Outfit Pitch',
      duration: 'full_30s',
      scriptMy: 'ဒုတိယ Script ဗားရှင်း။ နေပူထဲဝတ်လည်း လုံးဝမပူတဲ့ Linen ဂါဝန်လေးနော်။',
      ttsStyleInstruction: 'Excited energetic Myanmar tone v2.',
      suggestedVoiceName: 'Leda',
      suggestedVoiceCharacterEn: 'Youthful & Expressive',
      suggestedVoiceReasonMy: 'သွက်လက်တက်ကြွ',
      alternativeVoiceName: 'Zephyr',
      alternativeVoiceCharacterEn: 'Bright & Friendly',
      suggestedTemperature: 1.1,
      expressionNotesMy: 'စိတ်အားထက်သန်စွာ',
      estimatedSeconds: 28,
      generatedAt: '2026-12-02T11:00:00.000Z',
    });

    const savedMap = storageModule.getVoiceoverScriptsForProduct(product.id);
    const versions = storageModule.getVoiceoverScriptVersions(savedMap.vo_fashion_styling_pitch);
    assert.equal(versions.length, 2);
    assert.equal(versions[0].id, 'vo-v2');
    assert.equal(versions[1].id, 'vo-v1');

    // Backup export & parse includes voiceoverScriptsCache with previousVersions intact
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-02T11:00:00.000Z', product }],
    });
    assert.ok(backup.voiceoverScriptsCache?.[product.id]?.vo_fashion_styling_pitch);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const parsedVersions = storageModule.getVoiceoverScriptVersions(
      parsedBackup?.voiceoverScriptsCache?.[product.id]?.vo_fashion_styling_pitch,
    );
    assert.equal(parsedVersions.length, 2);
    assert.equal(parsedVersions[1].scriptMy, 'ပထမ Script ဗားရှင်း။ Linen ဂါဝန်လေး ပေါ့ပါးအေးမြတယ်။');

    // SSR renders both the voiceover version switcher bar and saved summary strip
    storageModule.saveVoiceoverUiState(product.id, {
      selectedStyleId: 'vo_fashion_styling_pitch',
      duration: 'full_30s',
      includePrice: true,
    });
    const html = renderToStaticMarkup(
      React.createElement(VoiceoverSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
        savedVoiceoverScripts: savedMap,
      }),
    );
    assert.ok(html.includes('data-testid="voiceover-versions-bar"'));
    assert.ok(html.includes('data-testid="saved-voiceover-scripts-summary"'));

    // Deleting one version keeps the older version intact
    const afterDelete = storageModule.deleteVoiceoverScriptVersionForProduct(
      product.id,
      'vo_fashion_styling_pitch',
      'vo-v2',
    );
    const remainingVersions = storageModule.getVoiceoverScriptVersions(
      afterDelete.vo_fashion_styling_pitch,
    );
    assert.equal(remainingVersions.length, 1);
    assert.equal(remainingVersions[0].id, 'vo-v1');
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});

