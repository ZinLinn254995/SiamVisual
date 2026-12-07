import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ON_SCREEN_TEXT_CATEGORIES,
  ON_SCREEN_TEXT_LINE_COUNTS,
  ON_SCREEN_TEXT_STYLES,
  getOnScreenTextStyleSuggestions,
  isValidOnScreenTextAnimationMode,
  isValidOnScreenTextLineCountId,
  isValidOnScreenTextStyleId,
} from '../src/lib/onScreenTextStyleLibrary';
import {
  buildDefaultLineTimeRange,
  normalizeOnScreenTextLine,
} from '../server/onScreenTextService';
import { OnScreenTextSection } from '../src/components/OnScreenTextSection';
import type { ProductItem } from '../src/types';

function makeProduct(overrides: Partial<ProductItem> = {}): ProductItem {
  return {
    id: 'ost-prod-1',
    thaiTitle: 'คุชชั่นแมตต์คุมมัน กันน้ำ ติดทนนาน',
    clearTitle: { my: 'Matte Oil-Control Cushion', en: 'Matte Oil-Control Cushion' },
    whatItIs: { my: 'အဆီထိန်း Matte Cushion', en: 'Matte oil-control cushion foundation' },
    whySilentWorks: { my: 'နေ့စဉ်သုံးပြရုံနဲ့ သိသာ', en: 'Easy everyday touch-up demo' },
    category: 'beauty',
    categoryLabel: { my: 'အလှကုန်နှင့် အသားအရေ', en: 'Beauty & Personal Care' },
    shopName: 'Bangkok Glow Lab',
    priceThb: 259,
    commissionRate: 0.15,
    commissionThb: 39,
    imageUrl: 'https://cdn.example.com/cushion.jpg',
    imageUrls: ['https://cdn.example.com/cushion.jpg'],
    visualTags: ['cushion', 'matte', 'makeup'],
    ...overrides,
  };
}

test('contains all 12 curated Stealth UGC + Story-Driven On-Screen Text styles across 4 categories', () => {
  assert.equal(ON_SCREEN_TEXT_STYLES.length, 12);
  assert.equal(ON_SCREEN_TEXT_CATEGORIES.length, 4);
  assert.deepEqual(
    ON_SCREEN_TEXT_CATEGORIES.map((c) => c.id),
    ['daily_routine', 'stealth_ugc', 'friction_relief', 'aesthetic_watch'],
  );
  assert.equal(new Set(ON_SCREEN_TEXT_STYLES.map((s) => s.id)).size, 12);
  assert.equal(new Set(ON_SCREEN_TEXT_STYLES.map((s) => s.name)).size, 12);
  assert.deepEqual(
    ON_SCREEN_TEXT_STYLES.map((s) => s.number),
    Array.from({ length: 12 }, (_, i) => i + 1),
  );

  assert.equal(ON_SCREEN_TEXT_LINE_COUNTS.length, 3);
  for (const style of ON_SCREEN_TEXT_STYLES) {
    assert.ok(style.nameMy.trim().length > 0);
    assert.ok(style.descMy.trim().length > 0);
    assert.ok(style.vibeTagEn.trim().length > 0);
    assert.ok(style.exampleFlowMy.trim().length > 10);
    assert.ok(style.aiDirectionHint.trim().length > 20);
  }
});

test('recommends diversified product-matched On-Screen Text styles across beauty, fashion, and home products', () => {
  const cushionSuggestions = getOnScreenTextStyleSuggestions(makeProduct(), 4);
  assert.equal(cushionSuggestions.length, 4);
  assert.equal(new Set(cushionSuggestions.map((s) => s.style.id)).size, 4);
  assert.equal(
    new Set(cushionSuggestions.map((s) => s.style.category)).size,
    4,
    'Expected diversified recommendations across all 4 On-Screen Text categories',
  );

  const dressSuggestions = getOnScreenTextStyleSuggestions(
    makeProduct({
      id: 'ost-dress-2',
      category: 'fashion',
      categoryLabel: { my: 'ဖက်ရှင်', en: 'Fashion' },
      thaiTitle: 'ชุดเดรสผ้าลินินแขนสั้น',
      clearTitle: { my: 'Linen Dress', en: 'Breathable Linen Dress' },
      whatItIs: { my: 'ပေါ့ပါးတဲ့ Linen ဂါဝန်', en: 'Lightweight summer linen dress' },
      visualTags: ['dress', 'linen'],
    }),
    4,
  );
  assert.equal(dressSuggestions.length, 4);
  assert.equal(new Set(dressSuggestions.map((s) => s.style.id)).size, 4);

  const homeSuggestions = getOnScreenTextStyleSuggestions(
    makeProduct({
      id: 'ost-home-3',
      category: 'home',
      categoryLabel: { my: 'အိမ်သုံး', en: 'Home Supplies' },
      thaiTitle: 'เตารีดไอน้ำพกพา 15 วิ',
      clearTitle: { my: 'Mini Steamer', en: 'Portable Mini Steamer' },
      whatItIs: { my: 'ခရီးဆောင် ရေနွေးငွေ့မီးပူ', en: 'Compact portable garment steamer' },
      visualTags: ['steamer', 'home'],
    }),
    4,
  );
  assert.equal(homeSuggestions.length, 4);
  assert.equal(new Set(homeSuggestions.map((s) => s.style.id)).size, 4);
});

test('sanitizes Burmese typing-animation lines, builds time ranges, and validates inputs', () => {
  const messy = '• Line 1: **နေ့လယ်ရောက်တော့ အသားအရေက အရင်လို မကြည်တော့ဘူး** "';
  const cleaned = normalizeOnScreenTextLine(messy);
  assert.equal(cleaned, 'နေ့လယ်ရောက်တော့ အသားအရေက အရင်လို မကြည်တော့ဘူး');
  assert.ok(!cleaned.includes('Line 1'));
  assert.ok(!cleaned.includes('**'));

  assert.equal(buildDefaultLineTimeRange(0, 1.8), '0.0s–1.8s');
  assert.equal(buildDefaultLineTimeRange(1, 1.8), '1.8s–3.6s');
  assert.equal(buildDefaultLineTimeRange(4, 1.8), '7.2s–9.0s');

  assert.equal(isValidOnScreenTextStyleId('ost_midday_reset'), true);
  assert.equal(isValidOnScreenTextStyleId('ost_after_work_tired'), true);
  assert.equal(isValidOnScreenTextStyleId('ost_night_winddown'), true);
  assert.equal(isValidOnScreenTextStyleId('invalid_ost_style'), false);

  assert.equal(isValidOnScreenTextLineCountId('lines_4'), true);
  assert.equal(isValidOnScreenTextLineCountId('lines_5'), true);
  assert.equal(isValidOnScreenTextLineCountId('lines_6'), true);
  assert.equal(isValidOnScreenTextLineCountId('lines_9'), false);

  assert.equal(isValidOnScreenTextAnimationMode('stack_down'), true);
  assert.equal(isValidOnScreenTextAnimationMode('replace_in_place'), true);
  assert.equal(isValidOnScreenTextAnimationMode('bounce_zoom'), false);
});

test('persists multiple On-Screen Text versions without overwriting, round-trips in backups, and SSR renders OnScreenTextSection', async () => {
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
    const product = makeProduct({ id: 'ost-ssr-1' });

    // 1. Fresh product renders Reference Text box, Generate button, empty preview, and NO style selector grid
    const emptyHtml = renderToStaticMarkup(
      React.createElement(OnScreenTextSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
      }),
    );
    assert.ok(emptyHtml.includes('data-testid="on-screen-text-section"'));
    assert.ok(emptyHtml.includes('data-testid="on-screen-text-reference-input"'));
    assert.ok(emptyHtml.includes('data-testid="generate-on-screen-text-btn"'));
    assert.ok(emptyHtml.includes('data-testid="on-screen-text-empty-preview"'));
    assert.ok(!emptyHtml.includes('data-testid="on-screen-text-style-grid"'));

    // 2. Save two versions (including across different AI-picked styles) and confirm neither overwrites the other
    storageModule.saveOnScreenTextForProduct(product.id, 'ost_midday_reset', {
      id: 'ost-v1',
      styleId: 'ost_midday_reset',
      styleName: 'Midday Reset',
      lineCount: 'lines_5',
      animationMode: 'stack_down',
      vibeTitleMy: 'နေ့လယ် အဆီပြန်တဲ့အချိန် အသာလေး ပြန်ပြင်တဲ့ ခံစားချက်',
      lines: [
        { lineNumber: 1, textMy: 'နေ့လယ်ရောက်တော့ အသားအရေက အရင်လို မကြည်တော့ဘူး', timeRange: '0.0s–1.9s', sceneCueMy: 'မှန်ကြည့်နေတဲ့အချိန်' },
        { lineNumber: 2, textMy: 'အဆီပြန်လာတာကို ပေါင်ဒါထပ်ပုတ်လိုက်ရင် ပိုကွက်သွားတယ်', timeRange: '1.9s–3.8s', sceneCueMy: 'နှာခေါင်းဘေးပြ' },
        { lineNumber: 3, textMy: 'အရင်ဆုံး အဆီကို ဖွဖွလေး ဖိစုပ်လိုက်တယ်', timeRange: '3.8s–5.7s', sceneCueMy: 'Blotting tissue ဖိ' },
        { lineNumber: 4, textMy: 'ပြီးမှ Matte ဘူးလေးနဲ့ ပါးပါးလေးပဲ ပြန်ဖိပုတ်လိုက်တာ', timeRange: '5.7s–7.6s', sceneCueMy: 'Cushion ဖိပုတ်' },
        { lineNumber: 5, textMy: 'ခဏလေးနဲ့ ပြန်ညက်ပြီး ကြည်သွားတာပဲ', timeRange: '7.6s–9.5s', sceneCueMy: 'ပြန်ကြည်သွားပုံ' },
      ],
      typingTipMy: 'စာကြောင်းတစ်ကြောင်းချင်းကို 1.5–2 စက္ကန့်လောက် ခြားပြီး Typing animation နဲ့ ပေါ်စေပါ။',
      estimatedSeconds: 10,
      generatedAt: '2026-12-06T10:00:00.000Z',
    });

    storageModule.saveOnScreenTextForProduct(product.id, 'ost_midday_reset', {
      id: 'ost-v2',
      styleId: 'ost_midday_reset',
      styleName: 'Midday Reset',
      lineCount: 'lines_4',
      animationMode: 'replace_in_place',
      vibeTitleMy: 'နေ့လယ်စာစားပြီး အမြန်ပြန်ညှိတဲ့ Stealth vibe',
      lines: [
        { lineNumber: 1, textMy: 'ထိုင်းနေပူထဲ နေ့လယ်ရောက်တာနဲ့ မျက်နှာက အဆီပြန်လာပြီ', timeRange: '0.0s–2.0s' },
        { lineNumber: 2, textMy: 'မိတ်ကပ်အသစ် ပြန်လိမ်းဖို့လည်း အချိန်မရှိဘူး', timeRange: '2.0s–4.0s' },
        { lineNumber: 3, textMy: 'ဒီ Matte ဘူးလေးနဲ့ပဲ ပါးပါးလေး ထပ်ဖိလိုက်တာ', timeRange: '4.0s–6.0s' },
        { lineNumber: 4, textMy: 'အထူကြီးမဖြစ်ဘဲ အသားနဲ့ ချက်ချင်းပြန်ကပ်သွားတာပဲ', timeRange: '6.0s–8.0s' },
      ],
      typingTipMy: 'Replace mode နဲ့ မျက်နှာအောက်ဘက်မှာ ငြိမ်ငြိမ်လေး ထားပြပါ။',
      estimatedSeconds: 8,
      generatedAt: '2026-12-06T11:00:00.000Z',
    });

    const savedMap = storageModule.getOnScreenTextsForProduct(product.id);
    const versions = storageModule.getOnScreenTextVersions(savedMap.ost_midday_reset);
    assert.equal(versions.length, 2);
    assert.equal(versions[0].id, 'ost-v2');
    assert.equal(versions[1].id, 'ost-v1');

    // 3. Backup export & parse preserves onScreenTextsCache with version history
    const backup = storageModule.buildBackupPayload({
      entries: [{ id: `prod_${product.id}`, savedAt: '2026-12-06T11:00:00.000Z', product }],
    });
    assert.ok(backup.onScreenTextsCache?.[product.id]?.ost_midday_reset);
    const parsedBackup = storageModule.parseBackupFile(JSON.stringify(backup));
    const parsedVersions = storageModule.getOnScreenTextVersions(
      parsedBackup?.onScreenTextsCache?.[product.id]?.ost_midday_reset,
    );
    assert.equal(parsedVersions.length, 2);
    assert.equal(parsedVersions[1].lines.length, 5);

    // 4. SSR renders populated state with unified version bar, preview trigger, copy all, and Reference Text box
    storageModule.saveOnScreenTextUiState(product.id, {
      lineCount: 'lines_4',
      animationMode: 'replace_in_place',
      customNote: 'ည ၈:၃၀ ရေချိုးပြီး အနားယူချိန်',
    });

    const populatedHtml = renderToStaticMarkup(
      React.createElement(OnScreenTextSection, {
        product,
        copiedKey: null,
        onCopyText: () => {},
      }),
    );
    assert.ok(populatedHtml.includes('data-testid="on-screen-text-reference-input"'));
    assert.ok(populatedHtml.includes('ည ၈:၃၀ ရေချိုးပြီး အနားယူချိန်'));
    assert.ok(populatedHtml.includes('data-testid="on-screen-text-versions-bar"'));
    assert.ok(populatedHtml.includes('data-testid="preview-typing-animation-btn"'));
    assert.ok(populatedHtml.includes('data-testid="copy-all-on-screen-text-btn"'));
    assert.ok(populatedHtml.includes('data-testid="generated-on-screen-text-lines"'));
    assert.ok(!populatedHtml.includes('data-testid="on-screen-text-style-grid"'));
    assert.ok(populatedHtml.includes('ထိုင်းနေပူထဲ နေ့လယ်ရောက်တာနဲ့ မျက်နှာက အဆီပြန်လာပြီ'));

    // 5. Deleting latest version keeps older version intact
    const afterDelete = storageModule.deleteOnScreenTextVersionForProduct(
      product.id,
      'ost_midday_reset',
      'ost-v2',
    );
    const remaining = storageModule.getOnScreenTextVersions(afterDelete.ost_midday_reset);
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0].id, 'ost-v1');
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as Record<string, unknown>).localStorage;
    } else {
      (globalThis as Record<string, unknown>).localStorage = prevLocalStorage;
    }
  }
});
