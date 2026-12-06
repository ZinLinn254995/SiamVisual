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

test('contains all 30 curated high-converting voiceover styles across 5 Core categories (6 each) with valid Google AI Studio TTS presets', () => {
  assert.equal(VOICEOVER_SCRIPT_STYLES.length, 30);
  assert.equal(VOICEOVER_STYLE_CATEGORIES.length, 5);
  assert.deepEqual(
    VOICEOVER_STYLE_CATEGORIES.map((c) => c.id),
    [
      'honest_review',
      'problem_selling',
      'viral_hooks',
      'story_aesthetic',
      'live_authority_vo',
    ],
  );
  assert.equal(new Set(VOICEOVER_SCRIPT_STYLES.map((s) => s.id)).size, 30);
  assert.equal(new Set(VOICEOVER_SCRIPT_STYLES.map((s) => s.name)).size, 30);
  assert.deepEqual(
    VOICEOVER_SCRIPT_STYLES.map((s) => s.number),
    Array.from({ length: 30 }, (_, i) => i + 1),
  );

  for (const cat of VOICEOVER_STYLE_CATEGORIES) {
    const count = VOICEOVER_SCRIPT_STYLES.filter((s) => s.category === cat.id).length;
    assert.equal(count, 6, `Expected 6 voiceover styles in ${cat.id}`);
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

test('recommends diversified product-matched voiceover styles across clothing, skincare, gadget, and home products', () => {
  const dressSuggestions = getVoiceoverStyleSuggestions(makeProduct(), 6);
  assert.equal(dressSuggestions.length, 6);
  assert.equal(new Set(dressSuggestions.map((s) => s.style.id)).size, 6);
  assert.ok(
    new Set(dressSuggestions.map((s) => s.style.category)).size >= 4,
    'Expected diversified recommendations across the 5 Core voiceover categories',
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
  assert.equal(serumSuggestions.length, 6);
  assert.equal(new Set(serumSuggestions.map((s) => s.style.id)).size, 6);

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
  assert.equal(gadgetSuggestions.length, 6);
  assert.ok(gadgetSuggestions.some((s) => s.style.category === 'problem_selling'));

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
  assert.equal(mosquitoSuggestions.length, 6);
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
  assert.equal(isValidVoiceoverStyleId('vo_pain_point_pas'), true);
  assert.equal(isValidVoiceoverStyleId('vo_curiosity_cliffhanger'), true);
  assert.equal(isValidVoiceoverStyleId('vo_soft_asmr_whisper'), true);
  assert.equal(isValidVoiceoverStyleId('vo_price_value_shock'), true);
  assert.equal(isValidVoiceoverStyleId('vo_ultra_short_7s_punchline'), true);
  assert.equal(isValidVoiceoverStyleId('vo_minimalist_clean_facts'), true);
  assert.equal(isValidVoiceoverStyleId('invalid_vo_style'), false);
  assert.equal(isValidVoiceoverDuration('short_10s'), true);
  assert.equal(isValidVoiceoverDuration('standard_15s'), true);
  assert.equal(isValidVoiceoverDuration('full_30s'), true);
  assert.equal(isValidVoiceoverDuration('60s'), false);
});

test('SSR renders VoiceoverSection workspace, 30 curated styles across 5 Core categories, and saved Google AI Studio TTS script & settings', async () => {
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

    // 1. Fresh product renders Generate button, 30-style catalog, and TTS voice preset preview
    const emptyHtml = renderToStaticMarkup(
      React.createElement(VoiceoverSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
      }),
    );

    assert.ok(emptyHtml.includes('data-testid="generate-voiceover-script-btn"'));
    assert.ok(emptyHtml.includes('Generate Voiceover Script'));
    assert.ok(emptyHtml.includes('Voiceover Script Styles (30)'));
    assert.ok(emptyHtml.includes('Honest Review &amp; Friend Talk'));
    assert.ok(emptyHtml.includes('Problem → Solution Sell'));
    assert.ok(emptyHtml.includes('Fast Viral Hooks'));
    assert.ok(emptyHtml.includes('Soft Aesthetic &amp; Story'));
    assert.ok(emptyHtml.includes('Quick Clear Pitch &amp; Deal'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-product-suggestions"'));
    assert.ok(emptyHtml.includes('data-testid="refresh-voiceover-pattern-visual_hook_action_beauty"'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-pattern-suggestions-visual_hook_action_beauty"'));
    assert.ok(!emptyHtml.includes('data-testid="voiceover-pattern-stage-visual_hook"'));
    assert.ok(emptyHtml.includes('data-testid="voiceover-empty-preview"'));
    assert.ok(emptyHtml.includes('Bestie Casual Recommendation'));
    assert.ok(emptyHtml.includes('Curiosity Cliffhanger Hook'));
    assert.ok(emptyHtml.includes('Soft ASMR Whisper Calm'));
    assert.ok(emptyHtml.includes('Price-to-Value Shock'));

    // 2. Saved AI voiceover script renders clean copy box + Google AI Studio TTS Expression + Voice Settings
    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_bestie_casual_rec', {
      styleId: 'vo_bestie_casual_rec',
      styleName: 'Bestie Casual Recommendation',
      duration: 'standard_15s',
      scriptMy:
        'ရာသီဥတုပူပူထဲ ဘာဝတ်ရမလဲ စဉ်းစားနေရင် ဒီ Linen ဂါဝန်လေး တစ်ချက်ကြည့်လိုက်ပါဦး။ အထည်သားက ပေါ့ပါးအေးမြပြီး အောက်က ခြင်းတောင်းလေးထဲကနေ ချက်ချင်းမှာလို့ရတယ်နော်။',
      ttsStyleInstruction:
        'Speak in bright, warm, conversational Myanmar like chatting with a close best friend.',
      suggestedVoiceName: 'Zephyr',
      suggestedVoiceCharacterEn: 'Bright & Friendly',
      suggestedVoiceReasonMy: 'ဖက်ရှင်နှင့် နေ့စဉ်ဝတ်စုံအတွက် ကြည်လင်သွက်လက်သောအသံ ဖြစ်ပါသည်။',
      alternativeVoiceName: 'Aoede',
      alternativeVoiceCharacterEn: 'Breezy & Natural',
      suggestedTemperature: 1.0,
      expressionNotesMy: 'အစပိုင်း ဖော်ရွေသွက်လက်စွာ ဖွင့်ပြီး အလယ်ပိုင်း အထည်သားခံစားချက် ပေါ်လွင်စေရန်',
      estimatedSeconds: 15,
      generatedAt: '2026-12-02T10:00:00.000Z',
    });

    storageModule.saveVoiceoverUiState(product.id, {
      selectedStyleId: 'vo_bestie_casual_rec',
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
    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_bestie_casual_rec', {
      id: 'vo-v1',
      styleId: 'vo_bestie_casual_rec',
      styleName: 'Bestie Casual Recommendation',
      duration: 'standard_15s',
      scriptMy: 'ပထမ Script ဗားရှင်း။ Linen ဂါဝန်လေး ပေါ့ပါးအေးမြတယ်။',
      ttsStyleInstruction: 'Warm friendly Myanmar tone v1.',
      suggestedVoiceName: 'Zephyr',
      suggestedVoiceCharacterEn: 'Bright & Friendly',
      suggestedVoiceReasonMy: 'ဖက်ရှင်အတွက် သင့်တော်',
      alternativeVoiceName: 'Aoede',
      alternativeVoiceCharacterEn: 'Breezy & Natural',
      suggestedTemperature: 1.0,
      expressionNotesMy: 'ဖော်ရွေသွက်လက်',
      estimatedSeconds: 15,
      generatedAt: '2026-12-02T10:00:00.000Z',
    });

    storageModule.saveVoiceoverScriptForProduct(product.id, 'vo_bestie_casual_rec', {
      id: 'vo-v2',
      styleId: 'vo_bestie_casual_rec',
      styleName: 'Bestie Casual Recommendation',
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
    const versions = storageModule.getVoiceoverScriptVersions(savedMap.vo_bestie_casual_rec);
    assert.equal(versions.length, 2);
    assert.equal(versions[0].id, 'vo-v2');
    assert.equal(versions[1].id, 'vo-v1');

    // Backup export & parse includes voiceoverScriptsCache with previousVersions intact
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-02T11:00:00.000Z', product }],
    });
    assert.ok(backup.voiceoverScriptsCache?.[product.id]?.vo_bestie_casual_rec);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const parsedVersions = storageModule.getVoiceoverScriptVersions(
      parsedBackup?.voiceoverScriptsCache?.[product.id]?.vo_bestie_casual_rec,
    );
    assert.equal(parsedVersions.length, 2);
    assert.equal(parsedVersions[1].scriptMy, 'ပထမ Script ဗားရှင်း။ Linen ဂါဝန်လေး ပေါ့ပါးအေးမြတယ်။');

    // SSR renders both the voiceover version switcher bar and saved summary strip
    storageModule.saveVoiceoverUiState(product.id, {
      selectedStyleId: 'vo_bestie_casual_rec',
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
      'vo_bestie_casual_rec',
      'vo-v2',
    );
    const remainingVersions = storageModule.getVoiceoverScriptVersions(
      afterDelete.vo_bestie_casual_rec,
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
