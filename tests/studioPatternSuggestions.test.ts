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

test('full-library mode ranks all suitable prompt and voiceover styles per stage with zero duplicates and distinct lead pages', () => {
  const backpack = makeProduct({ id: 'bag_full_pool' });
  const mensShirt = makeProduct({
    id: 'mens_polo_full_pool',
    thaiTitle: 'เสื้อโปโลผู้ชาย ผ้านุ่ม ใส่สบาย',
    clearTitle: { en: "Men's Breathable Cotton Polo Shirt", my: 'အမျိုးသားဝတ် ပိုလိုအင်္ကျီ' },
    whatItIs: { en: "Men's breathable cotton casual polo shirt", my: 'အမျိုးသားဝတ် အင်္ကျီ' },
    category: 'fashion',
    visualTags: ['men', 'shirt', 'cotton'],
  });

  // 1. Prompt Generator full pool
  const bagPromptSuite = getProductPatternPromptSuite(backpack, 'all');
  for (const plan of bagPromptSuite.patterns) {
    const leadSeenAcrossStages = new Set<string>();
    for (const stagePlan of plan.stages) {
      // Non-apparel excludes 6 apparel-only categories (300 styles) -> 1,300 domain-safe styles per step
      assert.equal(stagePlan.suggestions.length, 1300);
      assert.equal(
        new Set(stagePlan.suggestions.map((s) => s.style.id)).size,
        stagePlan.suggestions.length,
        `Stage ${stagePlan.stage.id} must have zero duplicate prompt styles`,
      );
      // Page 1 (first 5) should be category-diversified
      const page1Categories = new Set(
        stagePlan.suggestions.slice(0, 5).map((s) => s.style.styleCategory),
      );
      assert.equal(page1Categories.size, 5, `Expected 5 distinct categories on Page 1 of ${stagePlan.stage.id}`);
      // First 15 items (first 3 Refresh pages) must not overlap across Steps 1, 2, 3
      for (const item of stagePlan.suggestions.slice(0, 15)) {
        assert.equal(
          leadSeenAcrossStages.has(item.style.id),
          false,
          `Lead overlap ${item.style.id} across stages in ${plan.pattern.id}`,
        );
        leadSeenAcrossStages.add(item.style.id);
      }
    }
  }

  // Menswear full pool includes men's categories (1,550 styles) and still excludes women's neck-down
  const menPromptSuite = getProductPatternPromptSuite(mensShirt, 'all');
  for (const plan of menPromptSuite.patterns) {
    for (const stagePlan of plan.stages) {
      assert.equal(stagePlan.suggestions.length, 1550);
      assert.equal(
        stagePlan.suggestions.some((s) => s.style.styleCategory === 'womens_neckdown_tryon'),
        false,
      );
    }
  }

  // 2. Voiceover full pool (pattern-level direct suggestions + stage plans)
  const bagVoiceoverSuite = getProductPatternVoiceoverSuite(backpack, 'all');
  const patternLeadSeenAcrossPatterns = new Set<string>();
  for (const plan of bagVoiceoverSuite.patterns) {
    assert.ok(
      plan.suggestions.length >= 250,
      `Expected full suitable pattern-level voiceover pool (>=250), got ${plan.suggestions.length}`,
    );
    assert.equal(
      new Set(plan.suggestions.map((s) => s.style.id)).size,
      plan.suggestions.length,
      `Pattern ${plan.pattern.id} must have zero duplicate voiceover styles`,
    );
    // First 24 items (first 3 pages of 8) must not overlap across the 3 Patterns
    for (const item of plan.suggestions.slice(0, 24)) {
      assert.equal(
        patternLeadSeenAcrossPatterns.has(item.style.id),
        false,
        `Pattern-level voiceover lead overlap ${item.style.id} across patterns`,
      );
      patternLeadSeenAcrossPatterns.add(item.style.id);
    }
    for (const item of plan.suggestions) {
      assert.equal(
        /sunscreen|cat_owner|dog_walk|lip_tint/i.test(item.style.id),
        false,
        `Unrelated micro-niche voiceover ${item.style.id} leaked in pattern pool`,
      );
    }

    const leadSeenAcrossStages = new Set<string>();
    for (const stagePlan of plan.stages) {
      assert.ok(
        stagePlan.suggestions.length >= 250,
        `Expected full suitable voiceover pool (>=250), got ${stagePlan.suggestions.length}`,
      );
      assert.equal(
        new Set(stagePlan.suggestions.map((s) => s.style.id)).size,
        stagePlan.suggestions.length,
        `Stage ${stagePlan.stage.id} must have zero duplicate voiceover styles`,
      );
      for (const item of stagePlan.suggestions.slice(0, 15)) {
        assert.equal(
          leadSeenAcrossStages.has(item.style.id),
          false,
          `Voiceover lead overlap ${item.style.id} across stages in ${plan.pattern.id}`,
        );
        leadSeenAcrossStages.add(item.style.id);
      }
      for (const item of stagePlan.suggestions) {
        assert.equal(
          /sunscreen|cat_owner|dog_walk|lip_tint/i.test(item.style.id),
          false,
          `Unrelated micro-niche voiceover ${item.style.id} leaked in full pool`,
        );
      }
    }
  }
});

