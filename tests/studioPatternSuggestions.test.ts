import test from 'node:test';
import assert from 'node:assert/strict';
import type { ProductItem } from '../src/types';
import {
  STUDIO_VIDEO_PATTERNS,
  getProductPatternPromptSuite,
  getProductPatternVoiceoverSuite,
  getStudioPatternStageMeta,
  isValidStudioPatternId,
  isValidStudioPatternStageId,
} from '../src/lib/studioPatternSuggestions';

function makeProduct(overrides: Partial<ProductItem>): ProductItem {
  return {
    id: overrides.id ?? 'prod_test_1',
    thaiTitle: overrides.thaiTitle ?? 'กระเป๋าเป้เดินทาง กันน้ำ จุของได้เยอะ',
    clearTitle: overrides.clearTitle ?? {
      en: 'Expandable Waterproof Travel Backpack',
      my: 'ရေစိုခံ ခရီးဆောင်ကျောပိုးအိတ်',
    },
    whatItIs: overrides.whatItIs ?? {
      en: 'Multi-compartment waterproof travel backpack with laptop sleeve',
      my: 'အခန်းစုံပါ ရေစိုခံ ခရီးဆောင်အိတ်',
    },
    whySilentWorks: overrides.whySilentWorks ?? {
      en: 'Clear compartment layout demo',
      my: 'အတွင်းခန်းများ ရှင်းလင်းစွာပြနိုင်',
    },
    category: overrides.category ?? 'fashion',
    categoryLabel: overrides.categoryLabel ?? { en: 'Bags & Travel', my: 'အိတ်များ' },
    shopName: overrides.shopName ?? 'Travel Gear TH',
    imageUrl: 'https://example.com/product.jpg',
    imageUrls: ['https://example.com/product.jpg'],
    priceThb: overrides.priceThb ?? 590,
    commissionRate: 0.12,
    commissionThb: 71,
    visualTags: overrides.visualTags ?? ['backpack', 'travel', 'waterproof'],
    ...overrides,
  };
}

test('defines all 3 fixed narrative patterns with 3 sequential stages each', () => {
  assert.equal(STUDIO_VIDEO_PATTERNS.length, 3);
  assert.deepEqual(
    STUDIO_VIDEO_PATTERNS.map((p) => p.id),
    [
      'curiosity_reveal_satisfaction',
      'problem_solution_result',
      'visual_hook_action_beauty',
    ],
  );

  for (const pattern of STUDIO_VIDEO_PATTERNS) {
    assert.equal(pattern.stages.length, 3);
    assert.deepEqual(
      pattern.stages.map((s) => s.stepNumber),
      [1, 2, 3],
    );
    assert.ok(isValidStudioPatternId(pattern.id));
    for (const stage of pattern.stages) {
      assert.ok(isValidStudioPatternStageId(stage.id));
      const resolved = getStudioPatternStageMeta(pattern.id, stage.id);
      assert.equal(resolved.pattern.id, pattern.id);
      assert.equal(resolved.stage.id, stage.id);
    }
  }
});

test('generates unique, domain-safe stage-by-stage prompt suggestions for every pattern', () => {
  const backpack = makeProduct({ id: 'bag_travel' });
  const mensShirt = makeProduct({
    id: 'mens_polo',
    thaiTitle: 'เสื้อโปโลผู้ชาย ผ้านุ่ม ใส่สบาย',
    clearTitle: { en: "Men's Breathable Cotton Polo Shirt", my: 'အမျိုးသားဝတ် ပိုလိုအင်္ကျီ' },
    whatItIs: { en: "Men's breathable cotton casual polo shirt", my: 'အမျိုးသားဝတ် အင်္ကျီ' },
    category: 'fashion',
    visualTags: ['men', 'shirt', 'cotton'],
  });
  const perfume = makeProduct({
    id: 'luxury_perfume',
    thaiTitle: 'น้ำหอมผู้หญิง กลิ่นหอมติดทนนาน',
    clearTitle: { en: 'Floral Eau de Parfum 50ml', my: 'ပန်းရနံ့ ရေမွှေး' },
    whatItIs: { en: 'Long-lasting luxury floral fragrance bottle', my: 'ရေမွှေးပုလင်း' },
    category: 'beauty',
    visualTags: ['perfume', 'fragrance'],
    priceThb: 890,
  });

  const bagSuite = getProductPatternPromptSuite(backpack, 6);
  assert.equal(bagSuite.recommendedPatternId, 'problem_solution_result');

  const apparelOnlyCats = new Set([
    'mens_neckdown_tryon',
    'womens_neckdown_tryon',
    'apparel_parcel_unboxing',
    'apparel_luxury_unboxing',
    'fashion_runway_lookbook',
    'apparel_fabric_display',
  ]);

  for (const plan of bagSuite.patterns) {
    const seenIds = new Set<string>();
    for (const stagePlan of plan.stages) {
      assert.equal(stagePlan.suggestions.length, 6);
      assert.ok(stagePlan.stageTipMy.length > 10);
      for (const item of stagePlan.suggestions) {
        assert.equal(
          seenIds.has(item.style.id),
          false,
          `Duplicate style ${item.style.id} within pattern ${plan.pattern.id}`,
        );
        seenIds.add(item.style.id);
        assert.equal(
          apparelOnlyCats.has(item.style.styleCategory),
          false,
          `Non-apparel backpack must not receive apparel-only category ${item.style.styleCategory}`,
        );
      }
    }
  }

  // Men's shirt must never receive women's neck-down try-on
  const menSuite = getProductPatternPromptSuite(mensShirt, 6);
  for (const plan of menSuite.patterns) {
    for (const stagePlan of plan.stages) {
      for (const item of stagePlan.suggestions) {
        assert.notEqual(item.style.styleCategory, 'womens_neckdown_tryon');
      }
    }
  }

  // Perfume recommends visual_hook_action_beauty
  const perfumeSuite = getProductPatternPromptSuite(perfume, 6);
  assert.equal(perfumeSuite.recommendedPatternId, 'visual_hook_action_beauty');
});

test('generates unique, micro-niche-safe stage-by-stage voiceover suggestions for every pattern', () => {
  const backpack = makeProduct({ id: 'bag_travel_vo' });
  const kitchenTool = makeProduct({
    id: 'kitchen_organizer',
    thaiTitle: 'ชั้นวางของในครัว ประหยัดพื้นที่',
    clearTitle: { en: 'Multi-Tier Kitchen Counter Organizer Rack', my: 'မီးဖိုချောင် စင်' },
    whatItIs: { en: 'Space-saving kitchen storage rack', my: 'မီးဖိုချောင် ပစ္စည်းတင်စင်' },
    category: 'home',
    visualTags: ['kitchen', 'organizer', 'storage'],
  });

  for (const product of [backpack, kitchenTool]) {
    const suite = getProductPatternVoiceoverSuite(product, 6);
    assert.equal(suite.patterns.length, 3);
    assert.equal(suite.recommendedPatternId, 'problem_solution_result');

    for (const plan of suite.patterns) {
      const seenIds = new Set<string>();
      for (const stagePlan of plan.stages) {
        assert.equal(stagePlan.suggestions.length, 6);
        assert.ok(stagePlan.stageTipMy.length > 10);
        for (const item of stagePlan.suggestions) {
          assert.equal(
            seenIds.has(item.style.id),
            false,
            `Duplicate voiceover style ${item.style.id} within pattern ${plan.pattern.id}`,
          );
          seenIds.add(item.style.id);
          assert.equal(
            /sunscreen|cat_owner|dog_walk|lip_tint/i.test(item.style.id),
            false,
            `Unrelated micro-niche voiceover ${item.style.id} leaked for ${product.id}`,
          );
        }
      }
    }
  }
});
